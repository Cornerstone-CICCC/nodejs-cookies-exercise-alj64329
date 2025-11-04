"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const path_1 = __importDefault(require("path"));
const page_routes_1 = __importDefault(require("./routes/page.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.set('view engine', 'EJS');
app.set('views', path_1.default.join(__dirname, '../src/views'));
app.use((0, cookie_parser_1.default)(process.env.COOKIE_SECRET_KEY));
app.use(express_1.default.urlencoded({ extended: true })); // Allow form submission
app.use('/', page_routes_1.default);
//Fallback
app.use((req, res, next) => {
    res.status(404).send("Page not Found");
});
//start server
const PORT = process.env.PORT;
if (!PORT) {
    throw new Error("Missing port");
}
app.listen(PORT, () => {
    console.log(`Serevr is running on http://localhost:${PORT}`);
});
