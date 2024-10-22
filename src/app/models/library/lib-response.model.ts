import { LibraryItem } from "./library-item.model";

export class LibResponse {
	items: Array<LibraryItem> = [];
	pages: number = 0;
}
