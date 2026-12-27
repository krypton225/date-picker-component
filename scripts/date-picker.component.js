const DatePicker = (function () {
    class ID {
        static #TYPES = {
            CHARACTER: `abcdefghijklmnopqrstuvwxyz`,
            NUMBER: `0123456789`,
        };

        static #STATIC_LENGTH = {
            CHAR: 5,
            NUM: 3,
        };

        static #getRandom(type = this.#TYPES.CHARACTER, length = this.#STATIC_LENGTH.CHAR) {
            let generated = ``;

            for (let i = 0; i < length; i++) {
                const charCount = type.length;
                const random = Math.floor(Math.random() * charCount);

                generated += type.charAt(random);
            }

            return generated;
        }

        static get() {
            return `${this.#getRandom()}-${this.#getRandom(this.#TYPES.NUMBER, this.#STATIC_LENGTH.NUM)}`;
        }
    }

    class UIOperation {
        static #ELEMENT_TYPE = {
            BUTTON: `button`,
        };

        static createElement(params) {
            const { element, className, id, ariaLabel } = params;

            if (element instanceof HTMLUnknownElement) {
                throw new TypeError(`${element} is unknown HTML element.`);
            }

            const html = document.createElement(element);

            html.id = id ?? ``;
            html.className = className;

            if (html instanceof HTMLButtonElement) {
                html.type = this.#ELEMENT_TYPE.BUTTON;
                html.ariaLabel = ariaLabel;
            }

            return html;
        }

        static #getBestPositionToDraw() { }
    }

    class UIGenerator {
        static #CLASSES = {
            HEADER: `c-date-picker__header`,
            BODY: `c-date-picker__body`,
            ARROW: `c-date-picker__arrow`,
            IS_PREVIOUS: `is-previous`,
            IS_NEXT: `is-next`,
            MONTH_AND_YEAR: `c-date-picker__month-and-year`,
            CURRENT_MONTH: `c-date-picker__current-month`,
            CURRENT_YEAR: `c-date-picker__current-year`,
            TABLE: `c-date-picker__table`,
            TABLE_HEADER: `c-date-picker__table-header`,
            TABLE_HEADER_ROW: `c-date-picker__table-header-row`,
            DAY_NAME: `c-date-picker__day-name`,
            TABLE_BODY: `c-date-picker__table-body`,
            TABLE_BODY_ROW: `c-date-picker__table-body-row`,
            DAY_NUM: `c-date-picker__day-num`,
            DAY_BUTTON: `c-date-picker__day-button`,
        };

        static  #STATIC_TEXT = {
            PREVIOUS_MONTH: `Get previous month`,
            NEXT_MONTH: `Get next month`,
            IS_A_NEW_MONTH: `Get a new month`,
        };

        static  #ELEMENT_TYPE = {
            BUTTON: `button`,
        };

        static  #DAY_NAME_ARRAY = [
            `Sun`,
            `Mon`,
            `Tue`,
            `Wes`,
            `Thu`,
            `Fri`,
            `Sat`,
        ];

        constructor(params) {
            this.clickableIconId = params.clickableIconId;
            this.parentId = params.parentId;
            this.inputId = params.inputId;

            this.currentGeneratedId = ID.get();

            console.log(this.#init());
        }

        #init() {
            const container = this.createContainer();

            const header = this.createHeader();
            const body = this.createBody();

            const table = this.createTable();

            const tableHeader = this.createTableHeader();
            let tableHeaderRow = this.createTableHeaderRow();

            const tableBody = this.createTableBody();

            for (let i = 0; i < this.DAY_NAME_ARRAY.length; i++) {
                const row = this.createTableHeaderHead();
                row.textContent = this.DAY_NAME_ARRAY[i];

                tableHeaderRow.append(row);
            }

            tableHeader.append(tableHeaderRow);

            table.append(tableHeader, tableBody);

            body.append(table);

            container.append(header, body);

            return container;
        }

        static createContainer() {
            const container = UIOperation.createElement({
                element: `div`,
                className: `c-date-picker`,
                id: `${this.currentGeneratedId}-container`,
            });

            return container;
        }

        static createHeader() {
            const header = UIOperation.createElement(
                {
                    element: `div`,
                    className: this.#CLASSES.HEADER,
                    id: `${this.currentGeneratedId}-header`
                }
            );

            return header;
        }

        static createPreviousButton() {
            const button = UIOperation.createElement(
                {
                    element: `button`,
                    className: this.#CLASSES.IS_PREVIOUS,
                    id: `${this.currentGeneratedId}-previous-button`,
                    ariaLabel: this.#STATIC_TEXT.PREVIOUS_MONTH,
                }
            );

            return button;
        }

        static createMonthAndYear() {
            const monthAndYear = UIOperation.createElement(
                {
                    element: `div`,
                    className: this.#CLASSES.IS_PREVIOUS,
                    ariaLabel: this.#STATIC_TEXT.NEXT_MONTH,
                }
            );

            return monthAndYear;
        }

        static createCurrentMonth() {
            const currentMonth = UIOperation.createElement(
                {
                    element: `span`,
                    className: this.#CLASSES.CURRENT_MONTH,
                    id: `${this.currentGeneratedId}-current-month`,
                }
            );

            return currentMonth;
        }

        static createCurrentYear() {
            const currentYear = UIOperation.createElement(
                {
                    element: `span`,
                    className: this.#CLASSES.CURRENT_YEAR,
                    id: `${this.currentGeneratedId}-current-year`,
                }
            );

            return currentYear;
        }

        static createNextButton() {
            const button = UIOperation.createElement(
                {
                    element: `button`,
                    className: this.#CLASSES.IS_PREVIOUS,
                    id: `${this.currentGeneratedId}-next-button`,
                    ariaLabel: this.#STATIC_TEXT.NEXT_MONTH,
                }
            );

            return button;
        }

        static createBody() {
            const body = UIOperation.createElement({
                element: `div`,
                className: `c-date-picker__body`,
                id: `${this.currentGeneratedId}-body`,
            });

            return body;
        }

        static createTable() {
            const table = UIOperation.createElement({
                element: `table`,
                className: `c-date-picker__table`,
                id: `${this.currentGeneratedId}-table`,
            });

            return table;
        }

        static createTableHeader() {
            const tableHeader = UIOperation.createElement({
                element: `thead`,
                className: `c-date-picker__table-header`,
                id: `${this.currentGeneratedId}-table-header`,
            });

            return tableHeader;
        }

        static createTableHeaderRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: `c-date-picker__table-header-row`,
                id: `${this.currentGeneratedId}-table-header-row`,
            });

            return row;
        }

        static createTableHeaderHead() {
            const data = UIOperation.createElement({
                element: `th`,
                className: `c-date-picker__day-name`,
                id: `${this.currentGeneratedId}-table-day-name`,
            });

            return data;
        }

        static createTableBody() {
            const tableBody = UIOperation.createElement({
                element: `tbody`,
                className: `c-date-picker__table-body`,
                id: `${this.currentGeneratedId}-table-body`,
            });

            return tableBody;
        }

        static createTableBodyRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: `c-date-picker__table-body-row`,
                id: `${this.currentGeneratedId}-table-row`,
            });

            return row;
        }

        static createTableBodyRowData() {
            const data = UIOperation.createElement({
                element: `td`,
                className: `c-date-picker__day-num`,
                id: `${this.currentGeneratedId}-table-day-num`,
            });

            return data;
        }

        static createTableBodyRowDataButton(id) {
            const data = UIOperation.createElement({
                element: `button`,
                className: `c-date-picker__day-button`,
                id: `${id}-day-button`,
                ariaLabel: `${this.currentGeneratedId}-day-button`,
            });

            return data;
        }
    }

    class UICompositor {
        constructor() { }
    }

    class Core {

    }
})();

export default DatePicker;
