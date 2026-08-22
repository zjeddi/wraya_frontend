import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-no-item-found',
    imports: [],
    template: `
        <div class="NoItemFound">
            <svg class="Icon" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="11" cy="11" r="7"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="8" y1="11" x2="14" y2="11" stroke-linecap="round"></line>
            </svg>
            <h3>{{subject}}ی يافت نشد</h3>
        </div>
    `,
    styles: `
        .NoItemFound {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
            margin-top: 50px;
            padding: 40px 20px;
            text-align: center;
        }

        .NoItemFound .Icon {
            color: rgba(128, 128, 128, 0.45);
        }

        .NoItemFound h3 {
            margin: 0;
            font-size: 1.7em;
            font-weight: 500;
            color: rgba(128, 128, 128, 0.9);
        }
    `
})
export class NoItemFoundComponent {
    @Input() subject = "موضوع";
}