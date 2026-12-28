import { ID } from "./id-generator.js";

const DatePicker = (function () {
    class UIGenerator {
        CLASSES = {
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

        STATIC_TEXT = {
            PREVIOUS_MONTH: `Get previous month`,
            NEXT_MONTH: `Get next month`,
            IS_A_NEW_MONTH: `Get a new month`,
            NO_MONTH: `No month`,
            NO_YEAR: `No year`,
        };

        ELEMENT_TYPE = {
            BUTTON: `button`,
        };

        DAY_NAME_ARRAY = [
            `Sun`,
            `Mon`,
            `Tue`,
            `Wes`,
            `Thu`,
            `Fri`,
            `Sat`,
        ];

        MONTHS = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
        ];

        constructor() {
            this.currentGeneratedId = ID.get();
        }

        createContainer() {
            const container = UIOperation.createElement({
                element: `div`,
                className: `c-date-picker`,
                id: `${this.currentGeneratedId}-container`,
            });

            return container;
        }

        createHeader() {
            const header = UIOperation.createElement(
                {
                    element: `div`,
                    className: this.CLASSES.HEADER,
                    id: `${this.currentGeneratedId}-header`
                }
            );

            return header;
        }

        createPreviousButton() {
            const button = UIOperation.createElement(
                {
                    element: `button`,
                    className: `${this.CLASSES.ARROW} ${this.CLASSES.IS_PREVIOUS}`,
                    id: `${this.currentGeneratedId}-previous-button`,
                    ariaLabel: this.STATIC_TEXT.PREVIOUS_MONTH,
                }
            );

            return button;
        }

        createMonthAndYear() {
            const monthAndYear = UIOperation.createElement(
                {
                    element: `div`,
                    className: this.CLASSES.MONTH_AND_YEAR,
                }
            );

            return monthAndYear;
        }

        createCurrentMonth(month = this.STATIC_TEXT.NO_MONTH) {
            const currentMonth = UIOperation.createElement(
                {
                    element: `span`,
                    className: this.CLASSES.CURRENT_MONTH,
                    id: `${this.currentGeneratedId}-current-month`,
                    text: month,
                }
            );

            return currentMonth;
        }

        createCurrentYear(year = this.STATIC_TEXT.NO_YEAR) {
            const currentYear = UIOperation.createElement(
                {
                    element: `span`,
                    className: this.CLASSES.CURRENT_YEAR,
                    id: `${this.currentGeneratedId}-current-year`,
                    text: year,
                }
            );

            return currentYear;
        }

        createNextButton() {
            const button = UIOperation.createElement(
                {
                    element: `button`,
                    className: `${this.CLASSES.ARROW} ${this.CLASSES.IS_NEXT}`,
                    id: `${this.currentGeneratedId}-next-button`,
                    ariaLabel: this.STATIC_TEXT.NEXT_MONTH,
                }
            );

            return button;
        }

        createBody() {
            const body = UIOperation.createElement({
                element: `div`,
                className: `c-date-picker__body`,
                id: `${this.currentGeneratedId}-body`,
            });

            return body;
        }

        createTable() {
            const table = UIOperation.createElement({
                element: `table`,
                className: `c-date-picker__table`,
                id: `${this.currentGeneratedId}-table`,
            });

            return table;
        }

        createTableHeader() {
            const tableHeader = UIOperation.createElement({
                element: `thead`,
                className: `c-date-picker__table-header`,
                id: `${this.currentGeneratedId}-table-header`,
            });

            return tableHeader;
        }

        createTableHeaderRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: `c-date-picker__table-header-row`,
                id: `${this.currentGeneratedId}-table-header-row`,
            });

            return row;
        }

        createTableHeaderHead() {
            const data = UIOperation.createElement({
                element: `th`,
                className: `c-date-picker__day-name`,
                id: `${this.currentGeneratedId}-table-day-name`,
            });

            return data;
        }

        createTableBody() {
            const tableBody = UIOperation.createElement({
                element: `tbody`,
                className: `c-date-picker__table-body`,
                id: `${this.currentGeneratedId}-table-body`,
            });

            return tableBody;
        }

        createTableBodyRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: `c-date-picker__table-body-row`,
                id: `${this.currentGeneratedId}-table-row`,
            });

            return row;
        }

        createTableBodyRowData() {
            const data = UIOperation.createElement({
                element: `td`,
                className: `c-date-picker__day-num`,
                id: `${this.currentGeneratedId}-table-day-num`,
            });

            return data;
        }

        createTableBodyRowDataButton(id) {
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
        constructor(params) {
            this.clickableIconId = params.clickableIconId;
            this.parentId = params.parentId;
            this.inputId = params.inputId;

            this.uiGeneratorObj = new UIGenerator();
        }

        init() {
            const container = this.uiGeneratorObj.createContainer();

            const header = this.#initHeader();
            const body = this.uiGeneratorObj.createBody();
            const table = this.#initTable();

            body.append(table);

            container.append(header, body);

            return container;
        }

        #initHeader() {
            const date = new Date();
            const month = this.uiGeneratorObj.MONTHS[date.getMonth()];
            const year = date.getFullYear();

            const header = this.uiGeneratorObj.createHeader();
            const prevButton = this.uiGeneratorObj.createPreviousButton();
            const monthAndYearContainer = this.uiGeneratorObj.createMonthAndYear();
            const currentMonth = this.uiGeneratorObj.createCurrentMonth(month);
            const currentYear = this.uiGeneratorObj.createCurrentYear(year);
            const nextButton = this.uiGeneratorObj.createNextButton();

            monthAndYearContainer.append(
                currentMonth,
                ` - `,
                currentYear,
            );

            header.append(
                prevButton,
                monthAndYearContainer,
                nextButton,
            );

            return header;
        }

        #initTable() {
            const table = this.uiGeneratorObj.createTable();

            const tableHeader = this.uiGeneratorObj.createTableHeader();
            const tableHeaderRow = this.uiGeneratorObj.createTableHeaderRow();

            const tableBody = this.uiGeneratorObj.createTableBody();

            for (let i = 0; i < this.uiGeneratorObj.DAY_NAME_ARRAY.length; i++) {
                const row = this.uiGeneratorObj.createTableHeaderHead();
                row.textContent = this.uiGeneratorObj.DAY_NAME_ARRAY[i];

                tableHeaderRow.append(row);
            }

            tableHeader.append(tableHeaderRow);

            table.append(tableHeader, tableBody);

            return table;
        }
    }

    class UIOperation {
        static CLASSES = {
            DATE_PICKER: `c-date-picker`,
            WRAPPER: `c-date-picker__wrapper`,
            HIDE: `js-hide`,
            SHOW: `js-show`,
        };

        static ELEMENT_TYPE = {
            BUTTON: `button`,
        };

        static createElement(params) {
            const { element, className, id, ariaLabel, text } = params;

            if (element instanceof HTMLUnknownElement) {
                throw new TypeError(`${element} is unknown HTML element.`);
            }

            const html = document.createElement(element);

            html.id = id ?? ``;
            html.className = className;
            html.textContent = text ?? ``;

            if (html instanceof HTMLButtonElement) {
                html.type = this.ELEMENT_TYPE.BUTTON;
                html.ariaLabel = ariaLabel;
            }

            return html;
        }

        static injectToDOM(params) {
            const { parentID, clickableButtonId, } = params;

            const parent = document.getElementById(parentID);

            if (!parent) {
                return;
            }

            if (parent.querySelector(`.${UIOperation.CLASSES.DATE_PICKER}`)) {
                return;
            }

            const compositor = new UICompositor({
                parentId: parentID,
                clickableIconId: clickableButtonId,
                // this.inputId: inputId,
            });

            const container = compositor.init();

            parent.classList.add(UIOperation.CLASSES.WRAPPER);

            document.getElementById(clickableButtonId).insertAdjacentElement(`afterend`, container);
        }

        static #getBestPositionToDraw() { }
    }

    return {
        init: UIOperation.injectToDOM,
    };
})();

export default DatePicker;
