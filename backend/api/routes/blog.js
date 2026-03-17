/**
 * Blog Routes
 * Full CMS for blog posts and categories.
 *
 * Public endpoints serve only published posts with caching.
 * Admin endpoints handle CRUD for posts and categories.
 * A DB trigger auto-sets published_at when status → 'published'.
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth, requireAdmin, optionalAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// ─── Helpers ────────────────────────────────────────────────

/**
 * Allowed sort columns for public post listing.
 */
const POST_SORT_COLUMNS = {
  published_at: 'published_at',
  view_count: 'view_count',
  title: 'title',
};

/**
 * Build a partial Joi schema from blogPost for updates.
 * Makes every field optional so PATCH-style updates work via PUT.
 * @returns {import('joi').ObjectSchema}
 */
const blogPostPartialSchema = schemas.blogPost.fork(
  ['title', 'slug', 'content'],
  (field) => field.optional()
);

// ─── PUBLIC: GET /api/blog/posts ────────────────────────────
// List published posts with pagination, category/tag filters.

router.get('/posts', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = 'published_at',
      order = 'desc',
      category_id,
      tag,
    } = req.query;

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 10), 100);
    const sortCol = POST_SORT_COLUMNS[sort] || 'published_at';
    const ascending = order === 'asc';
    const offset = (pageNum - 1) * limitNum;

    // Build query — only published posts
    let query = supabaseAdmin
      .from('blog_posts')
      .select(`
        id,
        title,
        slug,
        excerpt,
        cover_image,
        tags,
        view_count,
        published_at,
        created_at,
        profiles!inner ( full_name ),
        blog_categories ( id, name, slug )
      `, { count: 'exact' })
      .eq('status', 'published');

    // Optional filters
    if (category_id) {
      query = query.eq('category_id', category_id);
    }

    if (tag) {
      query = query.contains('tags', [tag]);
    }

    const { data: posts, error, count } = await query
      .order(sortCol, { ascending })
      .range(offset, offset + limitNum - 1);

    if (error) {
      console.error('[blog/posts] Query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar postagens',
      });
    }

    // Flatten profile and category joins
    const transformed = (posts || []).map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      cover_image: p.cover_image,
      tags: p.tags,
      view_count: p.view_count,
      published_at: p.published_at,
      created_at: p.created_at,
      author_name: p.profiles?.full_name || 'Autor desconhecido',
      category: p.blog_categories
        ? { id: p.blog_categories.id, name: p.blog_categories.name, slug: p.blog_categories.slug }
        : null,
    }));

    const totalCount = count || 0;

    res.set('Cache-Control', 'public, s-maxage=120, max-age=60');

    return res.json({
      data: transformed,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: totalCount,
        total_pages: Math.ceil(totalCount / limitNum) || 1,
      },
    });
  } catch (err) {
    console.error('[blog/posts] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar postagens',
    });
  }
});

// ─── PUBLIC: GET /api/blog/posts/:slug ──────────────────────
// Get a single published post by slug. Increments view_count.

router.get('/posts/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    // Fetch the post with author and category
    const { data: post, error } = await supabaseAdmin
      .from('blog_posts')
      .select(`
        id,
        title,
        slug,
        excerpt,
        content,
        cover_image,
        tags,
        meta_title,
        meta_description,
        view_count,
        published_at,
        created_at,
        updated_at,
        profiles!inner ( full_name ),
        blog_categories ( id, name, slug )
      `)
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error) {
      console.error('[blog/posts/:slug] Query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar postagem',
      });
    }

    if (!post) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Postagem nao encontrada',
      });
    }

    // Increment view count asynchronously — don't block response
    supabaseAdmin
      .rpc('increment_blog_view_count', { post_id: post.id })
      .then(({ error: rpcError }) => {
        if (rpcError) {
          // Fallback: direct update if RPC doesn't exist
          supabaseAdmin
            .from('blog_posts')
            .update({ view_count: (post.view_count || 0) + 1 })
            .eq('id', post.id)
            .then(({ error: updateError }) => {
              if (updateError) {
                console.error('[blog/posts/:slug] View count update error:', updateError.message);
              }
            });
        }
      });

    const transformed = {
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      cover_image: post.cover_image,
      tags: post.tags,
      meta_title: post.meta_title,
      meta_description: post.meta_description,
      view_count: post.view_count,
      published_at: post.published_at,
      created_at: post.created_at,
      updated_at: post.updated_at,
      author_name: post.profiles?.full_name || 'Autor desconhecido',
      category: post.blog_categories
        ? { id: post.blog_categories.id, name: post.blog_categories.name, slug: post.blog_categories.slug }
        : null,
    };

    res.set('Cache-Control', 'public, s-maxage=300, max-age=120');

    return res.json({ data: transformed });
  } catch (err) {
    console.error('[blog/posts/:slug] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar postagem',
    });
  }
});

// ─── PUBLIC: GET /api/blog/categories ───────────────────────
// List all blog categories.

router.get('/categories', async (req, res) => {
  try {
    const { data: categories, error } = await supabaseAdmin
      .from('blog_categories')
      .select('id, name, slug, description, created_at')
      .order('name', { ascending: true });

    if (error) {
      console.error('[blog/categories] Query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar categorias do blog',
      });
    }

    res.set('Cache-Control', 'public, s-maxage=600, max-age=300');

    return res.json({ data: categories || [] });
  } catch (err) {
    console.error('[blog/categories] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar categorias do blog',
    });
  }
});

// ─── ADMIN: POST /api/blog/posts ────────────────────────────
// Create a new blog post. Requires admin role.

router.post(
  '/posts',
  requireAuth,
  requireAdmin,
  validate(schemas.blogPost),
  async (req, res) => {
    try {
      const {
        title,
        slug,
        excerpt,
        content,
        cover_image,
        category_id,
        status,
        tags,
      } = req.body;

      const { data: post, error } = await supabaseAdmin
        .from('blog_posts')
        .insert({
          author_id: req.user.id,
          title,
          slug,
          excerpt: excerpt || null,
          content,
          cover_image: cover_image || null,
          category_id: category_id || null,
          status: status || 'draft',
          tags: tags || [],
          meta_title: title,
          meta_description: excerpt || null,
        })
        .select()
        .single();

      if (error) {
        // Unique constraint on slug
        if (error.code === '23505') {
          return res.status(409).json({
            error: 'duplicate_slug',
            message: 'Ja existe uma postagem com este slug',
          });
        }

        console.error('[blog/posts/create] Insert error:', error.message);
        return res.status(400).json({
          error: 'create_error',
          message: 'Erro ao criar postagem',
        });
      }

      return res.status(201).json({
        message: 'Postagem criada com sucesso',
        data: post,
      });
    } catch (err) {
      console.error('[blog/posts/create] Unexpected error:', err.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao criar postagem',
      });
    }
  }
);

// ─── ADMIN: PUT /api/blog/posts/:id ─────────────────────────
// Update a blog post. Partial update — all fields optional.

router.put(
  '/posts/:id',
  requireAuth,
  requireAdmin,
  validate(blogPostPartialSchema),
  async (req, res) => {
    try {
      const { id } = req.params;

      // Verify the post exists
      const { data: existing, error: findError } = await supabaseAdmin
        .from('blog_posts')
        .select('id')
        .eq('id', id)
        .maybeSingle();

      if (findError) {
        console.error('[blog/posts/update] Find error:', findError.message);
        return res.status(500).json({
          error: 'internal_error',
          message: 'Erro ao buscar postagem',
        });
      }

      if (!existing) {
        return res.status(404).json({
          error: 'not_found',
          message: 'Postagem nao encontrada',
        });
      }

      // Build update payload from validated body
      const {
        title,
        slug,
        excerpt,
        content,
        cover_image,
        category_id,
        status,
        tags,
      } = req.body;

      const updateData = {};

      if (title !== undefined) updateData.title = title;
      if (slug !== undefined) updateData.slug = slug;
      if (excerpt !== undefined) updateData.excerpt = excerpt;
      if (content !== undefined) updateData.content = content;
      if (cover_image !== undefined) updateData.cover_image = cover_image;
      if (category_id !== undefined) updateData.category_id = category_id;
      if (status !== undefined) updateData.status = status;
      if (tags !== undefined) updateData.tags = tags;

      // No fields to update
      if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
          error: 'validation_error',
          message: 'Nenhum campo para atualizar',
        });
      }

      const { data: updated, error: updateError } = await supabaseAdmin
        .from('blog_posts')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (updateError) {
        // Unique constraint on slug
        if (updateError.code === '23505') {
          return res.status(409).json({
            error: 'duplicate_slug',
            message: 'Ja existe uma postagem com este slug',
          });
        }

        console.error('[blog/posts/update] Update error:', updateError.message);
        return res.status(400).json({
          error: 'update_error',
          message: 'Erro ao atualizar postagem',
        });
      }

      return res.json({
        message: 'Postagem atualizada com sucesso',
        data: updated,
      });
    } catch (err) {
      console.error('[blog/posts/update] Unexpected error:', err.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao atualizar postagem',
      });
    }
  }
);

// ─── ADMIN: DELETE /api/blog/posts/:id ──────────────────────
// Delete a blog post.

router.delete('/posts/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Verify the post exists before deleting
    const { data: existing, error: findError } = await supabaseAdmin
      .from('blog_posts')
      .select('id')
      .eq('id', id)
      .maybeSingle();

    if (findError) {
      console.error('[blog/posts/delete] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar postagem',
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Postagem nao encontrada',
      });
    }

    const { error: deleteError } = await supabaseAdmin
      .from('blog_posts')
      .delete()
      .eq('id', id);

    if (deleteError) {
      console.error('[blog/posts/delete] Delete error:', deleteError.message);
      return res.status(500).json({
        error: 'delete_error',
        message: 'Erro ao excluir postagem',
      });
    }

    return res.status(204).send();
  } catch (err) {
    console.error('[blog/posts/delete] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao excluir postagem',
    });
  }
});

// ─── ADMIN: POST /api/blog/categories ───────────────────────
// Create a new blog category.

router.post('/categories', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    // Minimal validation — name and slug are required
    if (!name || !slug) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Nome e slug sao obrigatorios',
      });
    }

    const { data: category, error } = await supabaseAdmin
      .from('blog_categories')
      .insert({
        name,
        slug,
        description: description || null,
      })
      .select()
      .single();

    if (error) {
      // Unique constraint on name or slug
      if (error.code === '23505') {
        return res.status(409).json({
          error: 'duplicate_category',
          message: 'Ja existe uma categoria com este nome ou slug',
        });
      }

      console.error('[blog/categories/create] Insert error:', error.message);
      return res.status(400).json({
        error: 'create_error',
        message: 'Erro ao criar categoria',
      });
    }

    return res.status(201).json({
      message: 'Categoria criada com sucesso',
      data: category,
    });
  } catch (err) {
    console.error('[blog/categories/create] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao criar categoria',
    });
  }
});

// ─── ADMIN: PUT /api/blog/categories/:id ────────────────────
// Update a blog category.

router.put('/categories/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Verify the category exists
    const { data: existing, error: findError } = await supabaseAdmin
      .from('blog_categories')
      .select('id')
      .eq('id', id)
      .maybeSingle();

    if (findError) {
      console.error('[blog/categories/update] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar categoria',
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Categoria nao encontrada',
      });
    }

    const { name, slug, description } = req.body;
    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (slug !== undefined) updateData.slug = slug;
    if (description !== undefined) updateData.description = description;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Nenhum campo para atualizar',
      });
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from('blog_categories')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      // Unique constraint on name or slug
      if (updateError.code === '23505') {
        return res.status(409).json({
          error: 'duplicate_category',
          message: 'Ja existe uma categoria com este nome ou slug',
        });
      }

      console.error('[blog/categories/update] Update error:', updateError.message);
      return res.status(400).json({
        error: 'update_error',
        message: 'Erro ao atualizar categoria',
      });
    }

    return res.json({
      message: 'Categoria atualizada com sucesso',
      data: updated,
    });
  } catch (err) {
    console.error('[blog/categories/update] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao atualizar categoria',
    });
  }
});

// ─── ADMIN: DELETE /api/blog/categories/:id ─────────────────
// Delete a blog category.

router.delete('/categories/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Verify the category exists
    const { data: existing, error: findError } = await supabaseAdmin
      .from('blog_categories')
      .select('id')
      .eq('id', id)
      .maybeSingle();

    if (findError) {
      console.error('[blog/categories/delete] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar categoria',
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Categoria nao encontrada',
      });
    }

    const { error: deleteError } = await supabaseAdmin
      .from('blog_categories')
      .delete()
      .eq('id', id);

    if (deleteError) {
      // FK constraint — posts still reference this category
      if (deleteError.code === '23503') {
        return res.status(409).json({
          error: 'category_in_use',
          message: 'Nao e possivel excluir: existem postagens vinculadas a esta categoria',
        });
      }

      console.error('[blog/categories/delete] Delete error:', deleteError.message);
      return res.status(500).json({
        error: 'delete_error',
        message: 'Erro ao excluir categoria',
      });
    }

    return res.status(204).send();
  } catch (err) {
    console.error('[blog/categories/delete] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao excluir categoria',
    });
  }
});

module.exports = router;
