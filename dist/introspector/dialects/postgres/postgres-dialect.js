"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostgresIntrospectorDialect = void 0;
const kysely_1 = require("kysely");
const dialect_1 = require("../../dialect");
const date_parser_1 = require("./date-parser");
const numeric_parser_1 = require("./numeric-parser");
const postgres_introspector_1 = require("./postgres-introspector");
class PostgresIntrospectorDialect extends dialect_1.IntrospectorDialect {
    constructor(options) {
        super();
        this.introspector = new postgres_introspector_1.PostgresIntrospector({
            defaultSchemas: options?.defaultSchemas,
            domains: options?.domains,
            partitions: options?.partitions,
        });
        this.options = {
            dateParser: options?.dateParser ?? date_parser_1.DEFAULT_DATE_PARSER,
            defaultSchemas: options?.defaultSchemas,
            domains: options?.domains ?? true,
            numericParser: options?.numericParser ?? numeric_parser_1.DEFAULT_NUMERIC_PARSER,
        };
    }
    async createKyselyDialect(options) {
        const { default: pg } = await import('pg');
        if (this.options.dateParser === 'string') {
            pg.types.setTypeParser(1082, (date) => date);
        }
        if (this.options.numericParser === 'number') {
            pg.types.setTypeParser(1700, Number);
        }
        else if (this.options.numericParser === 'number-or-string') {
            pg.types.setTypeParser(1700, (value) => {
                const number = Number(value);
                return number > Number.MAX_SAFE_INTEGER ||
                    number < Number.MIN_SAFE_INTEGER
                    ? value
                    : number;
            });
        }
        return new kysely_1.PostgresDialect({
            pool: new pg.Pool({
                connectionString: options.connectionString,
                ssl: options.ssl ? { rejectUnauthorized: false } : false,
            }),
        });
    }
}
exports.PostgresIntrospectorDialect = PostgresIntrospectorDialect;
//# sourceMappingURL=postgres-dialect.js.map