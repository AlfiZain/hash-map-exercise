import { HashMap } from './hashMap';

describe('Hash Map', () => {
  let map;

  beforeEach(() => {
    map = new HashMap();
  });

  describe('set', () => {
    it('stores value in correct bucket', () => {
      map.set('name', 'John');

      const index = map.hash('name');

      expect(map.buckets[index]).toBeDefined();
    });

    it('overwrites value for same key', () => {
      map.set('name', 'John');
      map.set('name', 'Doe');

      const value = map.get('name');

      expect(value).toBe('Doe');
    });
  });

  describe('get', () => {
    it('returns the correct value for an existing key', () => {
      map.set('name', 'John');

      const result = map.get('name');

      expect(result).toBe('John');
    });

    it('returns updated value if key is overwritten', () => {
      map.set('name', 'John');
      map.set('name', 'Doe');

      const result = map.get('name');

      expect(result).toBe('Doe');
    });

    it('returns null for a non-existing key', () => {
      const result = map.get('age');

      expect(result).toBeNull();
    });
  });

  describe('has', () => {
    it('returns true if key exists', () => {
      map.set('name', 'John');

      const result = map.has('name');

      expect(result).toBe(true);
    });

    it('returns false if key does not exist', () => {
      const result = map.has('age');

      expect(result).toBe(false);
    });

    it('returns false if bucket exists but key is not found', () => {
      map.set('name', 'John');

      const result = map.has('age');

      expect(result).toBe(false);
    });

    it('returns true after value overwrite', () => {
      map.set('name', 'John');
      map.set('name', 'Doe');

      const result = map.has('name');

      expect(result).toBe(true);
    });
  });

  describe('remove', () => {
    it('removes existing key and returns true', () => {
      map.set('name', 'John');

      const result = map.remove('name');

      expect(result).toBe(true);
      expect(map.get('name')).toBeNull();
    });

    it('returns false if key does not exist', () => {
      const result = map.remove('age');

      expect(result).toBe(false);
    });

    it('does not affect other keys', () => {
      map.set('name', 'John');
      map.set('age', 30);

      map.remove('name');

      expect(map.get('name')).toBeNull();
      expect(map.get('age')).toBe(30);
    });

    it('returns false when removing the same key twice', () => {
      map.set('name', 'John');

      map.remove('name');
      const result = map.remove('name');

      expect(result).toBe(false);
    });
  });

  describe('length', () => {
    it('returns 0 for empty hash map', () => {
      expect(map.length()).toBe(0);
    });

    it('returns correct number of stored keys', () => {
      map.set('name', 'John');
      map.set('age', 30);
      map.set('country', 'Micronesia');
      map.set('hobby', 'Coding');

      expect(map.length()).toBe(4);
    });

    it('does not increase when overwriting existing key', () => {
      map.set('name', 'John');
      map.set('name', 'Doe');

      expect(map.length()).toBe(1);
    });

    it('decreases after removing a key', () => {
      map.set('name', 'John');
      map.set('age', 30);

      map.remove('name');

      expect(map.length()).toBe(1);
    });

    it('returns 0 after removing all keys', () => {
      map.set('name', 'John');
      map.set('age', 30);

      map.remove('name');
      map.remove('age');

      expect(map.length()).toBe(0);
    });
  });

  describe('clear', () => {
    it('removes all entries from the hash map', () => {
      map.set('name', 'John');
      map.set('age', 30);

      map.clear();

      expect(map.length()).toBe(0);
      expect(map.get('name')).toBeNull();
      expect(map.get('age')).toBeNull();
    });

    it('works correctly on an already empty map', () => {
      map.clear();

      expect(map.length()).toBe(0);
    });

    it('allows new entries after clearing', () => {
      map.set('name', 'John');

      map.clear();
      map.set('age', 30);

      expect(map.length()).toBe(1);
      expect(map.get('age')).toBe(30);
    });
  });

  describe('keys', () => {
    it('returns an empty array for empty hash map', () => {
      expect(map.keys()).toEqual([]);
    });

    it('returns all keys in the hash map', () => {
      map.set('name', 'John');
      map.set('age', 30);
      map.set('country', 'Micronesia');
      map.set('hobby', 'Coding');

      const keys = map.keys();

      expect(keys).toContain('name');
      expect(keys).toContain('age');
      expect(keys).toContain('country');
      expect(keys).toContain('hobby');
      expect(keys.length).toBe(4);
    });

    it('does not include duplicate keys', () => {
      map.set('name', 'John');
      map.set('name', 'Doe');

      const keys = map.keys();

      expect(keys).toEqual(['name']);
    });

    it('updates after removing a key', () => {
      map.set('name', 'John');
      map.set('age', 30);

      map.remove('name');

      const keys = map.keys();

      expect(keys).toEqual(['age']);
    });

    it('returns empty array after clear', () => {
      map.set('name', 'John');

      map.clear();

      expect(map.keys()).toEqual([]);
    });
  });

  describe('values', () => {
    it('returns an empty array for empty hash map', () => {
      expect(map.values()).toEqual([]);
    });

    it('returns all values in the hash map', () => {
      map.set('name', 'John');
      map.set('age', 30);
      map.set('country', 'Micronesia');
      map.set('hobby', 'Coding');

      const values = map.values();

      expect(values).toContain('John');
      expect(values).toContain(30);
      expect(values).toContain('Micronesia');
      expect(values).toContain('Coding');
      expect(values.length).toBe(4);
    });

    it('updates value when key is overwritten', () => {
      map.set('name', 'John');
      map.set('name', 'Doe');

      const values = map.values();

      expect(values).toEqual(['Doe']);
    });

    it('updates after removing a key', () => {
      map.set('name', 'John');
      map.set('age', 30);

      map.remove('name');

      const values = map.values();

      expect(values).toEqual([30]);
    });

    it('returns empty array after clear', () => {
      map.set('name', 'John');

      map.clear();

      expect(map.values()).toEqual([]);
    });
  });

  describe('entries', () => {
    it('returns an empty array for empty hash map', () => {
      expect(map.entries()).toEqual([]);
    });

    it('returns all key-value pairs', () => {
      map.set('name', 'John');
      map.set('age', 30);
      map.set('country', 'Micronesia');
      map.set('hobby', 'Coding');

      const entries = map.entries();

      expect(entries).toContainEqual(['name', 'John']);
      expect(entries).toContainEqual(['age', 30]);
      expect(entries).toContainEqual(['country', 'Micronesia']);
      expect(entries).toContainEqual(['hobby', 'Coding']);
      expect(entries.length).toBe(4);
    });

    it('updates value when key is overwritten', () => {
      map.set('name', 'John');
      map.set('name', 'Doe');

      const entries = map.entries();

      expect(entries).toEqual([['name', 'Doe']]);
    });

    it('updates after removing a key', () => {
      map.set('name', 'John');
      map.set('age', 30);

      map.remove('name');

      const entries = map.entries();

      expect(entries).toEqual([['age', 30]]);
    });

    it('returns empty array after clear', () => {
      map.set('name', 'John');

      map.clear();

      expect(map.entries()).toEqual([]);
    });
  });

  describe('resize & load factor', () => {
    it('triggers resize when load factor threshold is exceeded', () => {
      const initialCapacity = map.capacity;

      for (let i = 0; i < 13; i++) {
        map.set(`key${i}`, i);
      }

      expect(map.capacity).toBe(initialCapacity * 2);
    });

    it('keeps all existing entries after resize', () => {
      for (let i = 0; i < 13; i++) {
        map.set(`key${i}`, i);
      }

      for (let i = 0; i < 13; i++) {
        expect(map.get(`key${i}`)).toBe(i);
      }
    });

    it('maintains correct length after resize', () => {
      for (let i = 0; i < 13; i++) {
        map.set(`key${i}`, i);
      }

      expect(map.length()).toBe(13);
    });

    it('does not duplicate entries after resize', () => {
      for (let i = 0; i < 13; i++) {
        map.set(`key${i}`, i);
      }

      const keys = map.keys();

      expect(keys.length).toBe(13);
    });

    it('rehashes keys correctly into new buckets', () => {
      for (let i = 0; i < 13; i++) {
        map.set(`key${i}`, i);
      }

      const index = map.hash('key1');

      expect(map.buckets[index]).toBeDefined();
      expect(map.get('key1')).toBe(1);
    });

    it('can continue inserting after resize', () => {
      for (let i = 0; i < 13; i++) {
        map.set(`key${i}`, i);
      }

      map.set('newKey', 999);

      expect(map.get('newKey')).toBe(999);
      expect(map.length()).toBe(14);
    });
  });
});
