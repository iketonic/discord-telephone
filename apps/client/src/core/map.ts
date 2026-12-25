/**
 * This is just like a regular map, but asynchonously applies an operation
 * to all the items in the Map.
 */
export class AsyncMap<K, V> extends Map<K, V> {
    /**
     * Simple boilerplate
     */
    private tasks<T>(c: (value: V, key: K, map: this) => T): T[] {
        return Array.from(this.entries()).map(([key, value]) => c(value, key, this));
    }

    /**
     * The same as doing `Array.prototype.forEach`. (naming collisions meant I couldn't name it forEach)
     * @param c The operation that will be carried out on values with those keys
     */
    public async exec(c: (value: V, key: K, map: this) => Promise<unknown> | unknown): Promise<void> {
        await Promise.allSettled(this.tasks((value, key) => c(value, key, this)));
    }

    /**
     * Same as doing `Array.prototype.map`.
     * @param c The operation that will be carried out on every item in the map
     * @returns The type that will be returned after the map has been carried out
     */
    public async map<R>(c: (value: V, key: K, map: this) => Promise<R> | R): Promise<R[]> {
        return Promise.all(this.tasks((value, key) => c(value, key, this)));
    }

    /**
     * The same as doing `Array.prototype.filter`.
     * @param predicate Filter pattern.
     * @returns Items which fit pattern.
     */
    public async filter(predicate: (value: V, key: K, map: this) => Promise<boolean> | boolean): Promise<Map<K, V>> {
        const entries = Array.from(this.entries());
        const results = await Promise.all(this.tasks((value, key) => predicate(value, key, this)));
        return new Map<K, V>(entries.filter((_, index) => results[index]));
    }
}