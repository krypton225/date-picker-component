import { ID } from "./id-generator.js";
import { RESOURCE } from "./date-picker-resource.js";

const DatePicker = (function () {
    class UIGenerator {
        constructor() {
            this.currentGeneratedId = ID.get();
        }

        createContainer() {
            const container = UIOperation.createElement({
                element: `div`,
                className: RESOURCE.CLASS_NAME.DATE_PICKER,
                id: `${this.currentGeneratedId}-container`,
            });

            return container;
        }

        createHeader() {
            const header = UIOperation.createElement(
                {
                    element: `div`,
                    className: RESOURCE.CLASS_NAME.HEADER,
                    id: `${this.currentGeneratedId}-header`
                }
            );

            return header;
        }

        createPreviousButton() {
            const button = UIOperation.createElement(
                {
                    element: `button`,
                    className: `${RESOURCE.CLASS_NAME.ARROW} ${RESOURCE.CLASS_NAME.IS_PREVIOUS}`,
                    id: `${this.currentGeneratedId}-previous-button`,
                    ariaLabel: RESOURCE.PREVIOUS_MONTH,
                }
            );

            return button;
        }

        createMonthAndYear() {
            const monthAndYear = UIOperation.createElement(
                {
                    element: `div`,
                    className: RESOURCE.CLASS_NAME.MONTH_AND_YEAR,
                }
            );

            return monthAndYear;
        }

        createCurrentMonth(month = STATIC_TEXT.NO_MONTH) {
            const currentMonth = UIOperation.createElement(
                {
                    element: `span`,
                    className: RESOURCE.CLASS_NAME.CURRENT_MONTH,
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
                    className: RESOURCE.CLASS_NAME.CURRENT_YEAR,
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
                    className: `${RESOURCE.CLASS_NAME.ARROW} ${RESOURCE.CLASS_NAME.IS_NEXT}`,
                    id: `${this.currentGeneratedId}-next-button`,
                    ariaLabel: RESOURCE.NEXT_MONTH,
                }
            );

            return button;
        }

        createBody() {
            const body = UIOperation.createElement({
                element: `div`,
                className: RESOURCE.CLASS_NAME.BODY,
                id: `${this.currentGeneratedId}-body`,
            });

            return body;
        }

        createTable() {
            const table = UIOperation.createElement({
                element: `table`,
                className: RESOURCE.CLASS_NAME.TABLE,
                id: `${this.currentGeneratedId}-table`,
            });

            return table;
        }

        createTableHeader() {
            const tableHeader = UIOperation.createElement({
                element: `thead`,
                className: RESOURCE.CLASS_NAME.TABLE_HEADER,
                id: `${this.currentGeneratedId}-table-header`,
            });

            return tableHeader;
        }

        createTableHeaderRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: RESOURCE.CLASS_NAME.TABLE_HEADER,
                id: `${this.currentGeneratedId}-table-header-row`,
            });

            return row;
        }

        createTableHeaderHead() {
            const data = UIOperation.createElement({
                element: `th`,
                className: RESOURCE.CLASS_NAME.DAY_NAME,
                id: `${this.currentGeneratedId}-table-day-name`,
            });

            return data;
        }

        createTableBody() {
            const tableBody = UIOperation.createElement({
                element: `tbody`,
                className: RESOURCE.CLASS_NAME.TABLE_BODY,
                id: `${this.currentGeneratedId}-table-body`,
            });

            return tableBody;
        }

        createTableBodyRow() {
            const row = UIOperation.createElement({
                element: `tr`,
                className: RESOURCE.CLASS_NAME.TABLE_BODY_ROW,
                id: `${this.currentGeneratedId}-table-row`,
            });

            return row;
        }

        createTableBodyRowData() {
            const data = UIOperation.createElement({
                element: `td`,
                className: RESOURCE.CLASS_NAME.DAY_NUM,
                id: `${this.currentGeneratedId}-table-day-num`,
            });

            return data;
        }

        createTableBodyRowDataButton(text) {
            const data = UIOperation.createElement({
                element: `button`,
                className: RESOURCE.CLASS_NAME.DAY_BUTTON,
                // id: `${id}-day-button`,
                ariaLabel: RESOURCE.CLICK_TO_SELECT,
                text,
            });

            return data;
        }
    }

    class UICompositor {
        static #currentYear = new Date().getFullYear();
        static #currentMonth = new Date().getMonth();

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
            const month = RESOURCE.MONTHS[date.getMonth()];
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
            const tableHeader = this.#initTableHeader();
            const tableBody = this.#initTableBody();

            table.append(tableHeader, tableBody);

            return table;
        }

        #initTableHeader() {
            const tableHeader = this.uiGeneratorObj.createTableHeader();
            const tableHeaderRow = this.uiGeneratorObj.createTableHeaderRow();

            for (let i = 0; i < RESOURCE.DAYS.length; i++) {
                const row = this.uiGeneratorObj.createTableHeaderHead();
                row.textContent = RESOURCE.DAYS[i];

                tableHeaderRow.append(row);
            }

            tableHeader.append(tableHeaderRow);

            return tableHeader;
        }

        #initTableBody() {
            const MAX_ROWS = 5;
            const MAX_DAYS_LENGTH = RESOURCE.DAYS.length;
            const CELLS = UIOperation.getCells(UICompositor.#currentYear, UICompositor.#currentMonth);

            const uiGeneratorObj = new UIGenerator();
            const tableBody = uiGeneratorObj.createTableBody();

            let currentState = 0;
            for (let i = 0; i < MAX_ROWS; i++) {
                const row = uiGeneratorObj.createTableBodyRow();

                let data;

                for (let j = 0; j < MAX_DAYS_LENGTH; j++) {
                    data = uiGeneratorObj.createTableBodyRowData();

                    if (CELLS[currentState]) {
                        const button = uiGeneratorObj.createTableBodyRowDataButton(CELLS[currentState]);

                        data.append(button);
                    }

                    row.append(data);

                    currentState++;
                }


                tableBody.append(row);
            }

            return tableBody;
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
                html.type = RESOURCE.ELEMENT_TYPE.BUTTON;
                html.ariaLabel = ariaLabel;
            }

            return html;
        }

        static injectToDOM(params) {
            const { parentId, buttonId, inputId } = params;

            const parent = document.getElementById(parentId);
            const button = document.getElementById(buttonId);
            const input = document.getElementById(inputId);

            if (!parent) {
                return;
            }

            if (parent.querySelector(`.${RESOURCE.CLASS_NAME.DATE_PICKER}`)) {
                return;
            }

            const compositor = new UICompositor();

            const container = compositor.init();

            parent.classList.add(RESOURCE.CLASS_NAME.WRAPPER);

            button.insertAdjacentElement(`afterend`, container);
        }

        static getCells(year, month) {
            const cells = [];

            const firstDay = new Date(year, month, 1).getDay();
            const countDaysInMonth = new Date(year, month + 1, 0).getDate();

            for (let i = 0, day = 1; i < countDaysInMonth + firstDay; i++) {
                if (i < firstDay) {
                    cells.push(null);
                } else {
                    cells.push(day);
                    day++;
                }
            }

            return cells;
        }

        static #getPrevMonth() { }

        static #getNextMonth() { }

        static #getBestPositionToDraw() { }
    }

    class UIEvents {
        static chooseDayHandler(event) {
            event.stopPropagation();

            const target = event.target;
            const tag = target.tagName.toLowerCase();

            if (tag !== RESOURCE.ELEMENT_TYPE.BUTTON) {
                return;
            }

            const value = target.textContent;

            return +value;
        }
    }

    return {
        init: UIOperation.injectToDOM,
    };
})();

export default DatePicker;
