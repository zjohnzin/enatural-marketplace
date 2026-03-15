import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('Yampi SDK (FOUND-02)', () => {
  describe('Typed responses', () => {
    it.todo('getProducts() returns YampiPaginatedResponse shape with data array and meta.pagination');

    it.todo('getProduct(id) returns a single YampiProduct with skus and images');

    it.todo('getCategories() returns YampiPaginatedResponse with YampiCategory items');
  });

  describe('Mock data', () => {
    it.todo('mock data contains 8+ products across 3 categories');

    it.todo('mock products have realistic Brazilian Portuguese names and De/Por pricing');

    it.todo('SDK returns mock data when YAMPI_USE_MOCKS=true');
  });
});
