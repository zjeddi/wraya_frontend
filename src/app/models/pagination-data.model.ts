export class PaginationData {
    count: number = 0;
    current: number = 0;
    base: string = "";

    public get prev() {
        return this.current - 1;
    }

    public get next() {
        return this.current + 1;
    }

    public get firstPage() {
        return this.base + "0";
    }

    public get prevPage() {
        return this.base + this.prev;
    }

    public get nextPage() {
        return this.base + this.next;
    }

    public get lastPage() {
        return this.base + (this.count - 1);
    }

}
