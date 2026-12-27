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

export {
    ID,
};
