import { ID } from "./id-generator.js";

const DatePicker = (function () {
    const CLASSES = {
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
        DATE_PICKER: `c-date-picker`,
        WRAPPER: `c-date-picker__wrapper`,
        HIDE: `js-hide`,
        SHOW: `js-show`,
    };

    const STATIC_TEXT = {
        PREVIOUS_MONTH: `Get previous month`,
        NEXT_MONTH: `Get next month`,
        IS_A_NEW_MONTH: `Get a new month`,
        NO_MONTH: `No month`,
        NO_YEAR: `No year`,
    };

    const ELEMENT_TYPE = {
        BUTTON: `button`,
    };

    const DAY_NAME_ARRAY = [
        `Sun`,
        `Mon`,
        `Tue`,
        `Wes`,
        `Thu`,
        `Fri`,
        `Sat`,
    ];

    const MONTHS = [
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

    class UIGenerator {
        constructor() {
            this.currentGeneratedId = ID.get();
        }

        createContainer() {
            const container = UIOperation.createElement({
                element: `div`,
                className: CLASSES.DATE_PICKER,
                id: `${this.currentGeneratedId}-container`,
            });

            return container;
        }

        createHeader() {
            const header = UIOperation.createElement(
                {
                    element: `div`,
                    className: CLASSES.HEADER,
                    id: `${this.currentGeneratedId}-header`
                }
            );

            return header;
        }

        createPreviousButton() {
            const button = UIOperation.createElement(
                {
                    element: `button`,
                    className: `${CLASSES.ARROW} ${CLASSES.IS_PREVIOUS}`,
                    id: `${this.currentGeneratedId}-previous-button`,
                    ariaLabel: STATIC_TEXT.PREVIOUS_MONTH,
                }
            );

            return button;
        }

        createMonthAndYear() {
            const monthAndYear = UIOperation.createElement(
                {
                    element: `div`,
                    className: CLASSES.MONTH_AND_YEAR,
                }
            );

            return monthAndYear;
        }

        createCurrentMonth(month = STATIC_TEXT.NO_MONTH) {
            const currentMonth = UIOperation.createElement(
                {
                    element: `span`,
                    className: CLASSES.CURRENT_MONTH,
                    id: `${this.currentGeneratedId}-current-month`,
                    text: month,
                }
            );

            return currentMonth;
        }

        createCurrentYear(year = STATIC_TEXT.NO_YEAR) {
            const currentYear = UIOperation.createElement(
                {
                    element: `span`,
                    className: CLASSES.CURRENT_YEAR,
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
                    className: `${CLASSES.ARROW} ${CLASSES.IS_NEXT}`,
                    id: `${this.currentGeneratedId}-next-button`,
                    ariaLabel: STATIC_TEXT.NEXT_MONTH,
                }
            );

            return button;
        }

        createBody() {
            const body = UIOperation.createElement({
                element: `div`,
                className: CLASSES.BODY,
                id: `${this.currentGeneratedId}-body`,
            });

            return body;
        }

        createTable() {
            const table = UIOperation.createElement({
                element: `table`,
                className: CLASSES.TABLE,
                id: `${this.currentGeneratedId}-table`,
            });

            return table;
        }

        createTableHeader() {
            const tableHeader = UIOperation.createElement({
                element: `thead`,
                className: CLASSES.TABLE_HEADER,
                id: `${this.currentGeneratedId}-table-header`,
            });

            return tableHeader;
        }

        createTableHeaderRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: CLASSES.TABLE_HEADER,
                id: `${this.currentGeneratedId}-table-header-row`,
            });

            return row;
        }

        createTableHeaderHead() {
            const data = UIOperation.createElement({
                element: `th`,
                className: CLASSES.DAY_NAME,
                id: `${this.currentGeneratedId}-table-day-name`,
            });

            return data;
        }

        createTableBody() {
            const tableBody = UIOperation.createElement({
                element: `tbody`,
                className: CLASSES.TABLE_BODY,
                id: `${this.currentGeneratedId}-table-body`,
            });

            return tableBody;
        }

        createTableBodyRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: CLASSES.TABLE_BODY_ROW,
                id: `${this.currentGeneratedId}-table-row`,
            });

            return row;
        }

        createTableBodyRowData() {
            const data = UIOperation.createElement({
                element: `td`,
                className: CLASSES.DAY_NUM,
                id: `${this.currentGeneratedId}-table-day-num`,
            });

            return data;
        }

        createTableBodyRowDataButton(id) {
            const data = UIOperation.createElement({
                element: `button`,
                className: CLASSES.DAY_BUTTON,
                id: `${id}-day-button`,
                ariaLabel: `${this.currentGeneratedId}-day-button`,
            });

            return data;
        }
    }

    class UICompositor {
        constructor() {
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
            const month = MONTHS[date.getMonth()];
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

            for (let i = 0; i < DAY_NAME_ARRAY.length; i++) {
                const row = this.uiGeneratorObj.createTableHeaderHead();
                row.textContent = DAY_NAME_ARRAY[i];

                tableHeaderRow.append(row);
            }

            tableHeader.append(tableHeaderRow);

            table.append(tableHeader, tableBody);

            return table;
        }
    }

    class UIOperation {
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
                html.type = ELEMENT_TYPE.BUTTON;
                html.ariaLabel = ariaLabel;
            }

            return html;
        }

        static injectToDOM(params) {
            const { parentId, clickableButtonId, inputId } = params;

            const parent = document.getElementById(parentId);

            if (!parent) {
                return;
            }

            if (parent.querySelector(`.${CLASSES.DATE_PICKER}`)) {
                return;
            }

            const compositor = new UICompositor();

            const container = compositor.init();

            parent.classList.add(CLASSES.WRAPPER);

            document.getElementById(clickableButtonId).insertAdjacentElement(`afterend`, container);
        }

        static #getBestPositionToDraw() { }
    }

    return {
        init: UIOperation.injectToDOM,
    };
})();

export default DatePicker;
