/**
 * Registro de locks retidos, indexado pelo valor do token.
 *
 * A chave de indexação é o token único do lock, e não a thread: o Node não tem identidade de thread
 * para tarefas assíncronas, e o token é justamente a credencial de posse correta.
 */
export class LockRegistry {
    entries = new Map();
    add(entry) {
        this.entries.set(entry.token.value, entry);
    }
    get(tokenValue) {
        return this.entries.get(tokenValue);
    }
    remove(tokenValue) {
        return this.entries.delete(tokenValue);
    }
    /** Cópia de todos os locks retidos (segura para iterar enquanto o registro muda). */
    list() {
        return [...this.entries.values()];
    }
    /** Esvazia o registro e devolve os locks que estavam retidos. */
    clear() {
        const all = this.list();
        this.entries.clear();
        return all;
    }
    get size() {
        return this.entries.size;
    }
}
