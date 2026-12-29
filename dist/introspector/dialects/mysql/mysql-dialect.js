"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MysqlIntrospectorDialect = void 0;
const kysely_1 = require("kysely");
const dialect_1 = require("../../dialect");
const mysql_introspector_1 = require("./mysql-introspector");
class MysqlIntrospectorDialect extends dialect_1.IntrospectorDialect {
    constructor() {
        super(...arguments);
        this.introspector = new mysql_introspector_1.MysqlIntrospector();
    }
    async createKyselyDialect(options) {
        const { createPool } = await import('mysql2');
        return new kysely_1.MysqlDialect({
            pool: createPool({
                uri: options.connectionString,
            }),
        });
    }
}
exports.MysqlIntrospectorDialect = MysqlIntrospectorDialect;
//# sourceMappingURL=mysql-dialect.js.map