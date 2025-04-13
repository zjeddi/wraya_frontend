import { PageContact } from './bootstrap/page-contact.model';
export class PaginationData {
    count: number = 0;
    current: number = 0;
    base: string = "";
    appendix: string = "";
    showNext: boolean = true;
    showLast: boolean = true;

    public get prev() {
        return parseInt(this.current.toString()) - 1;
    }

    public get next() {
        return parseInt(this.current.toString()) + 1;
    }

    public get firstPage() {
        let p = this.base + "0";
        if (this.appendix) {
            p += this.appendix;
        } 
        return p;
    }

    public get prevPage() {
        let p = this.base + this.prev;
        if (this.appendix) {
            p += this.appendix;
        } 
        return p;
    }

    public get nextPage() {
        let p = this.base + this.next;
        if (this.appendix) {
            p += this.appendix;
        } 
        return p;
    }

    public get lastPage() {
        let p = this.base + (this.count - 1);
        if (this.appendix) {
            p += this.appendix;
        } 
        return p;
    }
}
