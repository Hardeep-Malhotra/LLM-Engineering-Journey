"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoaderError = void 0;
class LoaderError extends Error {
    statusCode;
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.name = "LoaderError";
    }
}
exports.LoaderError = LoaderError;
