"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqliteIntrospectorDialect = void 0;
const kysely_1 = require("kysely");
const dialect_1 = require("../../dialect");
const sqlite_introspector_1 = require("./sqlite-introspector");
class SqliteIntrospectorDialect extends dialect_1.IntrospectorDialect {
    constructor() {
        super(...arguments);
        this.introspector = new sqlite_introspector_1.SqliteIntrospector();
    }
    async createKyselyDialect(options) {
        const { default: Database } = await import('better-sqlite3');
        return new kysely_1.SqliteDialect({
            database: new Database(options.connectionString),
        });
    }
}
exports.SqliteIntrospectorDialect = SqliteIntrospectorDialect;
//# sourceMappingURL=sqlite-dialect.js.map