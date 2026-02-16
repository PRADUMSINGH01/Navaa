(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/6c0ff_drizzle-orm_mysql-core_a6acd363._.js",
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/count.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlCountBuilder",
    ()=>MySqlCountBuilder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
;
;
class MySqlCountBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"] {
    constructor(params){
        super(MySqlCountBuilder.buildEmbeddedCount(params.source, params.filters).queryChunks);
        this.params = params;
        this.mapWith(Number);
        this.session = params.session;
        this.sql = MySqlCountBuilder.buildCount(params.source, params.filters);
    }
    sql;
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlCountBuilder";
    [Symbol.toStringTag] = "MySqlCountBuilder";
    session;
    static buildEmbeddedCount(source, filters) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`(select count(*) from ${source}${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(" where ").if(filters)}${filters})`;
    }
    static buildCount(source, filters) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`select count(*) as count from ${source}${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(" where ").if(filters)}${filters}`;
    }
    then(onfulfilled, onrejected) {
        return Promise.resolve(this.session.count(this.sql)).then(onfulfilled, onrejected);
    }
    catch(onRejected) {
        return this.then(void 0, onRejected);
    }
    finally(onFinally) {
        return this.then((value)=>{
            onFinally?.();
            return value;
        }, (reason)=>{
            onFinally?.();
            throw reason;
        });
    }
}
;
 //# sourceMappingURL=count.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/checks.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Check",
    ()=>Check,
    "CheckBuilder",
    ()=>CheckBuilder,
    "check",
    ()=>check
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
;
class CheckBuilder {
    constructor(name, value){
        this.name = name;
        this.value = value;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlCheckBuilder";
    brand;
    /** @internal */ build(table) {
        return new Check(table, this);
    }
}
class Check {
    constructor(table, builder){
        this.table = table;
        this.name = builder.name;
        this.value = builder.value;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlCheck";
    name;
    value;
}
function check(name, value) {
    return new CheckBuilder(name, value);
}
;
 //# sourceMappingURL=checks.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/foreign-keys.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ForeignKey",
    ()=>ForeignKey,
    "ForeignKeyBuilder",
    ()=>ForeignKeyBuilder,
    "foreignKey",
    ()=>foreignKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.utils.js [middleware-edge] (ecmascript)");
;
;
class ForeignKeyBuilder {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlForeignKeyBuilder";
    /** @internal */ reference;
    /** @internal */ _onUpdate;
    /** @internal */ _onDelete;
    constructor(config, actions){
        this.reference = ()=>{
            const { name, columns, foreignColumns } = config();
            return {
                name,
                columns,
                foreignTable: foreignColumns[0].table,
                foreignColumns
            };
        };
        if (actions) {
            this._onUpdate = actions.onUpdate;
            this._onDelete = actions.onDelete;
        }
    }
    onUpdate(action) {
        this._onUpdate = action;
        return this;
    }
    onDelete(action) {
        this._onDelete = action;
        return this;
    }
    /** @internal */ build(table) {
        return new ForeignKey(table, this);
    }
}
class ForeignKey {
    constructor(table, builder){
        this.table = table;
        this.reference = builder.reference;
        this.onUpdate = builder._onUpdate;
        this.onDelete = builder._onDelete;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlForeignKey";
    reference;
    onUpdate;
    onDelete;
    getName() {
        const { name, columns, foreignColumns } = this.reference();
        const columnNames = columns.map((column)=>column.name);
        const foreignColumnNames = foreignColumns.map((column)=>column.name);
        const chunks = [
            this.table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["TableName"]],
            ...columnNames,
            foreignColumns[0].table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["TableName"]],
            ...foreignColumnNames
        ];
        return name ?? `${chunks.join("_")}_fk`;
    }
}
function foreignKey(config) {
    function mappedConfig() {
        const { name, columns, foreignColumns } = config;
        return {
            name,
            columns,
            foreignColumns
        };
    }
    return new ForeignKeyBuilder(mappedConfig);
}
;
 //# sourceMappingURL=foreign-keys.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/indexes.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Index",
    ()=>Index,
    "IndexBuilder",
    ()=>IndexBuilder,
    "IndexBuilderOn",
    ()=>IndexBuilderOn,
    "index",
    ()=>index,
    "uniqueIndex",
    ()=>uniqueIndex
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
;
class IndexBuilderOn {
    constructor(name, unique){
        this.name = name;
        this.unique = unique;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlIndexBuilderOn";
    on(...columns) {
        return new IndexBuilder(this.name, columns, this.unique);
    }
}
class IndexBuilder {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlIndexBuilder";
    /** @internal */ config;
    constructor(name, columns, unique){
        this.config = {
            name,
            columns,
            unique
        };
    }
    using(using) {
        this.config.using = using;
        return this;
    }
    algorithm(algorithm) {
        this.config.algorithm = algorithm;
        return this;
    }
    lock(lock) {
        this.config.lock = lock;
        return this;
    }
    /** @internal */ build(table) {
        return new Index(this.config, table);
    }
}
class Index {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlIndex";
    config;
    constructor(config, table){
        this.config = {
            ...config,
            table
        };
    }
}
function index(name) {
    return new IndexBuilderOn(name, false);
}
function uniqueIndex(name) {
    return new IndexBuilderOn(name, true);
}
;
 //# sourceMappingURL=indexes.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/unique-constraint.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UniqueConstraint",
    ()=>UniqueConstraint,
    "UniqueConstraintBuilder",
    ()=>UniqueConstraintBuilder,
    "UniqueOnConstraintBuilder",
    ()=>UniqueOnConstraintBuilder,
    "unique",
    ()=>unique,
    "uniqueKeyName",
    ()=>uniqueKeyName
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.utils.js [middleware-edge] (ecmascript)");
;
;
function unique(name) {
    return new UniqueOnConstraintBuilder(name);
}
function uniqueKeyName(table, columns) {
    return `${table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["TableName"]]}_${columns.join("_")}_unique`;
}
class UniqueConstraintBuilder {
    constructor(columns, name){
        this.name = name;
        this.columns = columns;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlUniqueConstraintBuilder";
    /** @internal */ columns;
    /** @internal */ build(table) {
        return new UniqueConstraint(table, this.columns, this.name);
    }
}
class UniqueOnConstraintBuilder {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlUniqueOnConstraintBuilder";
    /** @internal */ name;
    constructor(name){
        this.name = name;
    }
    on(...columns) {
        return new UniqueConstraintBuilder(columns, this.name);
    }
}
class UniqueConstraint {
    constructor(table, columns, name){
        this.table = table;
        this.columns = columns;
        this.name = name ?? uniqueKeyName(this.table, this.columns.map((column)=>column.name));
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlUniqueConstraint";
    columns;
    name;
    nullsNotDistinct = false;
    getName() {
        return this.name;
    }
}
;
 //# sourceMappingURL=unique-constraint.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlColumn",
    ()=>MySqlColumn,
    "MySqlColumnBuilder",
    ()=>MySqlColumnBuilder,
    "MySqlColumnBuilderWithAutoIncrement",
    ()=>MySqlColumnBuilderWithAutoIncrement,
    "MySqlColumnWithAutoIncrement",
    ()=>MySqlColumnWithAutoIncrement
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/column-builder.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/column.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$foreign$2d$keys$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/foreign-keys.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$unique$2d$constraint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/unique-constraint.js [middleware-edge] (ecmascript)");
;
;
;
;
;
class MySqlColumnBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlColumnBuilder";
    foreignKeyConfigs = [];
    references(ref, actions = {}) {
        this.foreignKeyConfigs.push({
            ref,
            actions
        });
        return this;
    }
    unique(name) {
        this.config.isUnique = true;
        this.config.uniqueName = name;
        return this;
    }
    generatedAlwaysAs(as, config) {
        this.config.generated = {
            as,
            type: "always",
            mode: config?.mode ?? "virtual"
        };
        return this;
    }
    /** @internal */ buildForeignKeys(column, table) {
        return this.foreignKeyConfigs.map(({ ref, actions })=>{
            return ((ref2, actions2)=>{
                const builder = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$foreign$2d$keys$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ForeignKeyBuilder"](()=>{
                    const foreignColumn = ref2();
                    return {
                        columns: [
                            column
                        ],
                        foreignColumns: [
                            foreignColumn
                        ]
                    };
                });
                if (actions2.onUpdate) {
                    builder.onUpdate(actions2.onUpdate);
                }
                if (actions2.onDelete) {
                    builder.onDelete(actions2.onDelete);
                }
                return builder.build(table);
            })(ref, actions);
        });
    }
}
class MySqlColumn extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"] {
    constructor(table, config){
        if (!config.uniqueName) {
            config.uniqueName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$unique$2d$constraint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["uniqueKeyName"])(table, [
                config.name
            ]);
        }
        super(table, config);
        this.table = table;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlColumn";
}
class MySqlColumnBuilderWithAutoIncrement extends MySqlColumnBuilder {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlColumnBuilderWithAutoIncrement";
    constructor(name, dataType, columnType){
        super(name, dataType, columnType);
        this.config.autoIncrement = false;
    }
    autoincrement() {
        this.config.autoIncrement = true;
        this.config.hasDefault = true;
        return this;
    }
}
class MySqlColumnWithAutoIncrement extends MySqlColumn {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlColumnWithAutoIncrement";
    autoIncrement = this.config.autoIncrement;
}
;
 //# sourceMappingURL=common.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/bigint.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlBigInt53",
    ()=>MySqlBigInt53,
    "MySqlBigInt53Builder",
    ()=>MySqlBigInt53Builder,
    "MySqlBigInt64",
    ()=>MySqlBigInt64,
    "MySqlBigInt64Builder",
    ()=>MySqlBigInt64Builder,
    "bigint",
    ()=>bigint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlBigInt53Builder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBigInt53Builder";
    constructor(name, unsigned = false){
        super(name, "number", "MySqlBigInt53");
        this.config.unsigned = unsigned;
    }
    /** @internal */ build(table) {
        return new MySqlBigInt53(table, this.config);
    }
}
class MySqlBigInt53 extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBigInt53";
    getSQLType() {
        return `bigint${this.config.unsigned ? " unsigned" : ""}`;
    }
    mapFromDriverValue(value) {
        if (typeof value === "number") {
            return value;
        }
        return Number(value);
    }
}
class MySqlBigInt64Builder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBigInt64Builder";
    constructor(name, unsigned = false){
        super(name, "bigint", "MySqlBigInt64");
        this.config.unsigned = unsigned;
    }
    /** @internal */ build(table) {
        return new MySqlBigInt64(table, this.config);
    }
}
class MySqlBigInt64 extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBigInt64";
    getSQLType() {
        return `bigint${this.config.unsigned ? " unsigned" : ""}`;
    }
    // eslint-disable-next-line unicorn/prefer-native-coercion-functions
    mapFromDriverValue(value) {
        return BigInt(value);
    }
}
function bigint(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    if (config.mode === "number") {
        return new MySqlBigInt53Builder(name, config.unsigned);
    }
    return new MySqlBigInt64Builder(name, config.unsigned);
}
;
 //# sourceMappingURL=bigint.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/binary.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlBinary",
    ()=>MySqlBinary,
    "MySqlBinaryBuilder",
    ()=>MySqlBinaryBuilder,
    "binary",
    ()=>binary
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$buffer__$5b$external$5d$__$28$node$3a$buffer$2c$__cjs$29$__ = /*#__PURE__*/ __turbopack_context__.i("[externals]/node:buffer [external] (node:buffer, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlBinaryBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBinaryBuilder";
    constructor(name, length){
        super(name, "string", "MySqlBinary");
        this.config.length = length;
    }
    /** @internal */ build(table) {
        return new MySqlBinary(table, this.config);
    }
}
class MySqlBinary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBinary";
    length = this.config.length;
    mapFromDriverValue(value) {
        if (typeof value === "string") return value;
        if (__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$buffer__$5b$external$5d$__$28$node$3a$buffer$2c$__cjs$29$__["Buffer"].isBuffer(value)) return value.toString();
        const str = [];
        for (const v of value){
            str.push(v === 49 ? "1" : "0");
        }
        return str.join("");
    }
    getSQLType() {
        return this.length === void 0 ? `binary` : `binary(${this.length})`;
    }
}
function binary(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlBinaryBuilder(name, config.length);
}
;
 //# sourceMappingURL=binary.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/boolean.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlBoolean",
    ()=>MySqlBoolean,
    "MySqlBooleanBuilder",
    ()=>MySqlBooleanBuilder,
    "boolean",
    ()=>boolean
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
class MySqlBooleanBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBooleanBuilder";
    constructor(name){
        super(name, "boolean", "MySqlBoolean");
    }
    /** @internal */ build(table) {
        return new MySqlBoolean(table, this.config);
    }
}
class MySqlBoolean extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlBoolean";
    getSQLType() {
        return "boolean";
    }
    mapFromDriverValue(value) {
        if (typeof value === "boolean") {
            return value;
        }
        return value === 1;
    }
}
function boolean(name) {
    return new MySqlBooleanBuilder(name ?? "");
}
;
 //# sourceMappingURL=boolean.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/char.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlChar",
    ()=>MySqlChar,
    "MySqlCharBuilder",
    ()=>MySqlCharBuilder,
    "char",
    ()=>char
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlCharBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlCharBuilder";
    constructor(name, config){
        super(name, "string", "MySqlChar");
        this.config.length = config.length;
        this.config.enum = config.enum;
    }
    /** @internal */ build(table) {
        return new MySqlChar(table, this.config);
    }
}
class MySqlChar extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlChar";
    length = this.config.length;
    enumValues = this.config.enum;
    getSQLType() {
        return this.length === void 0 ? `char` : `char(${this.length})`;
    }
}
function char(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlCharBuilder(name, config);
}
;
 //# sourceMappingURL=char.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/custom.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlCustomColumn",
    ()=>MySqlCustomColumn,
    "MySqlCustomColumnBuilder",
    ()=>MySqlCustomColumnBuilder,
    "customType",
    ()=>customType
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlCustomColumnBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlCustomColumnBuilder";
    constructor(name, fieldConfig, customTypeParams){
        super(name, "custom", "MySqlCustomColumn");
        this.config.fieldConfig = fieldConfig;
        this.config.customTypeParams = customTypeParams;
    }
    /** @internal */ build(table) {
        return new MySqlCustomColumn(table, this.config);
    }
}
class MySqlCustomColumn extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlCustomColumn";
    sqlName;
    mapTo;
    mapFrom;
    constructor(table, config){
        super(table, config);
        this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
        this.mapTo = config.customTypeParams.toDriver;
        this.mapFrom = config.customTypeParams.fromDriver;
    }
    getSQLType() {
        return this.sqlName;
    }
    mapFromDriverValue(value) {
        return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
    }
    mapToDriverValue(value) {
        return typeof this.mapTo === "function" ? this.mapTo(value) : value;
    }
}
function customType(customTypeParams) {
    return (a, b)=>{
        const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
        return new MySqlCustomColumnBuilder(name, config, customTypeParams);
    };
}
;
 //# sourceMappingURL=custom.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/date.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDate",
    ()=>MySqlDate,
    "MySqlDateBuilder",
    ()=>MySqlDateBuilder,
    "MySqlDateString",
    ()=>MySqlDateString,
    "MySqlDateStringBuilder",
    ()=>MySqlDateStringBuilder,
    "date",
    ()=>date
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlDateBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateBuilder";
    constructor(name){
        super(name, "date", "MySqlDate");
    }
    /** @internal */ build(table) {
        return new MySqlDate(table, this.config);
    }
}
class MySqlDate extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDate";
    constructor(table, config){
        super(table, config);
    }
    getSQLType() {
        return `date`;
    }
    mapFromDriverValue(value) {
        return new Date(value);
    }
}
class MySqlDateStringBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateStringBuilder";
    constructor(name){
        super(name, "string", "MySqlDateString");
    }
    /** @internal */ build(table) {
        return new MySqlDateString(table, this.config);
    }
}
class MySqlDateString extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateString";
    constructor(table, config){
        super(table, config);
    }
    getSQLType() {
        return `date`;
    }
}
function date(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    if (config?.mode === "string") {
        return new MySqlDateStringBuilder(name);
    }
    return new MySqlDateBuilder(name);
}
;
 //# sourceMappingURL=date.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/datetime.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDateTime",
    ()=>MySqlDateTime,
    "MySqlDateTimeBuilder",
    ()=>MySqlDateTimeBuilder,
    "MySqlDateTimeString",
    ()=>MySqlDateTimeString,
    "MySqlDateTimeStringBuilder",
    ()=>MySqlDateTimeStringBuilder,
    "datetime",
    ()=>datetime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlDateTimeBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateTimeBuilder";
    constructor(name, config){
        super(name, "date", "MySqlDateTime");
        this.config.fsp = config?.fsp;
    }
    /** @internal */ build(table) {
        return new MySqlDateTime(table, this.config);
    }
}
class MySqlDateTime extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateTime";
    fsp;
    constructor(table, config){
        super(table, config);
        this.fsp = config.fsp;
    }
    getSQLType() {
        const precision = this.fsp === void 0 ? "" : `(${this.fsp})`;
        return `datetime${precision}`;
    }
    mapToDriverValue(value) {
        return value.toISOString().replace("T", " ").replace("Z", "");
    }
    mapFromDriverValue(value) {
        return /* @__PURE__ */ new Date(value.replace(" ", "T") + "Z");
    }
}
class MySqlDateTimeStringBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateTimeStringBuilder";
    constructor(name, config){
        super(name, "string", "MySqlDateTimeString");
        this.config.fsp = config?.fsp;
    }
    /** @internal */ build(table) {
        return new MySqlDateTimeString(table, this.config);
    }
}
class MySqlDateTimeString extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateTimeString";
    fsp;
    constructor(table, config){
        super(table, config);
        this.fsp = config.fsp;
    }
    getSQLType() {
        const precision = this.fsp === void 0 ? "" : `(${this.fsp})`;
        return `datetime${precision}`;
    }
}
function datetime(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    if (config?.mode === "string") {
        return new MySqlDateTimeStringBuilder(name, config);
    }
    return new MySqlDateTimeBuilder(name, config);
}
;
 //# sourceMappingURL=datetime.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/decimal.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDecimal",
    ()=>MySqlDecimal,
    "MySqlDecimalBigInt",
    ()=>MySqlDecimalBigInt,
    "MySqlDecimalBigIntBuilder",
    ()=>MySqlDecimalBigIntBuilder,
    "MySqlDecimalBuilder",
    ()=>MySqlDecimalBuilder,
    "MySqlDecimalNumber",
    ()=>MySqlDecimalNumber,
    "MySqlDecimalNumberBuilder",
    ()=>MySqlDecimalNumberBuilder,
    "decimal",
    ()=>decimal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlDecimalBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDecimalBuilder";
    constructor(name, config){
        super(name, "string", "MySqlDecimal");
        this.config.precision = config?.precision;
        this.config.scale = config?.scale;
        this.config.unsigned = config?.unsigned;
    }
    /** @internal */ build(table) {
        return new MySqlDecimal(table, this.config);
    }
}
class MySqlDecimal extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDecimal";
    precision = this.config.precision;
    scale = this.config.scale;
    unsigned = this.config.unsigned;
    mapFromDriverValue(value) {
        if (typeof value === "string") return value;
        return String(value);
    }
    getSQLType() {
        let type = "";
        if (this.precision !== void 0 && this.scale !== void 0) {
            type += `decimal(${this.precision},${this.scale})`;
        } else if (this.precision === void 0) {
            type += "decimal";
        } else {
            type += `decimal(${this.precision})`;
        }
        type = type === "decimal(10,0)" || type === "decimal(10)" ? "decimal" : type;
        return this.unsigned ? `${type} unsigned` : type;
    }
}
class MySqlDecimalNumberBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDecimalNumberBuilder";
    constructor(name, config){
        super(name, "number", "MySqlDecimalNumber");
        this.config.precision = config?.precision;
        this.config.scale = config?.scale;
        this.config.unsigned = config?.unsigned;
    }
    /** @internal */ build(table) {
        return new MySqlDecimalNumber(table, this.config);
    }
}
class MySqlDecimalNumber extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDecimalNumber";
    precision = this.config.precision;
    scale = this.config.scale;
    unsigned = this.config.unsigned;
    mapFromDriverValue(value) {
        if (typeof value === "number") return value;
        return Number(value);
    }
    mapToDriverValue = String;
    getSQLType() {
        let type = "";
        if (this.precision !== void 0 && this.scale !== void 0) {
            type += `decimal(${this.precision},${this.scale})`;
        } else if (this.precision === void 0) {
            type += "decimal";
        } else {
            type += `decimal(${this.precision})`;
        }
        type = type === "decimal(10,0)" || type === "decimal(10)" ? "decimal" : type;
        return this.unsigned ? `${type} unsigned` : type;
    }
}
class MySqlDecimalBigIntBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDecimalBigIntBuilder";
    constructor(name, config){
        super(name, "bigint", "MySqlDecimalBigInt");
        this.config.precision = config?.precision;
        this.config.scale = config?.scale;
        this.config.unsigned = config?.unsigned;
    }
    /** @internal */ build(table) {
        return new MySqlDecimalBigInt(table, this.config);
    }
}
class MySqlDecimalBigInt extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDecimalBigInt";
    precision = this.config.precision;
    scale = this.config.scale;
    unsigned = this.config.unsigned;
    mapFromDriverValue = BigInt;
    mapToDriverValue = String;
    getSQLType() {
        let type = "";
        if (this.precision !== void 0 && this.scale !== void 0) {
            type += `decimal(${this.precision},${this.scale})`;
        } else if (this.precision === void 0) {
            type += "decimal";
        } else {
            type += `decimal(${this.precision})`;
        }
        type = type === "decimal(10,0)" || type === "decimal(10)" ? "decimal" : type;
        return this.unsigned ? `${type} unsigned` : type;
    }
}
function decimal(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    const mode = config?.mode;
    return mode === "number" ? new MySqlDecimalNumberBuilder(name, config) : mode === "bigint" ? new MySqlDecimalBigIntBuilder(name, config) : new MySqlDecimalBuilder(name, config);
}
;
 //# sourceMappingURL=decimal.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/double.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDouble",
    ()=>MySqlDouble,
    "MySqlDoubleBuilder",
    ()=>MySqlDoubleBuilder,
    "double",
    ()=>double
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlDoubleBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDoubleBuilder";
    constructor(name, config){
        super(name, "number", "MySqlDouble");
        this.config.precision = config?.precision;
        this.config.scale = config?.scale;
        this.config.unsigned = config?.unsigned;
    }
    /** @internal */ build(table) {
        return new MySqlDouble(table, this.config);
    }
}
class MySqlDouble extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDouble";
    precision = this.config.precision;
    scale = this.config.scale;
    unsigned = this.config.unsigned;
    getSQLType() {
        let type = "";
        if (this.precision !== void 0 && this.scale !== void 0) {
            type += `double(${this.precision},${this.scale})`;
        } else if (this.precision === void 0) {
            type += "double";
        } else {
            type += `double(${this.precision})`;
        }
        return this.unsigned ? `${type} unsigned` : type;
    }
}
function double(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlDoubleBuilder(name, config);
}
;
 //# sourceMappingURL=double.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/enum.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlEnumColumn",
    ()=>MySqlEnumColumn,
    "MySqlEnumColumnBuilder",
    ()=>MySqlEnumColumnBuilder,
    "MySqlEnumObjectColumn",
    ()=>MySqlEnumObjectColumn,
    "MySqlEnumObjectColumnBuilder",
    ()=>MySqlEnumObjectColumnBuilder,
    "mysqlEnum",
    ()=>mysqlEnum
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
class MySqlEnumColumnBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlEnumColumnBuilder";
    constructor(name, values){
        super(name, "string", "MySqlEnumColumn");
        this.config.enumValues = values;
    }
    /** @internal */ build(table) {
        return new MySqlEnumColumn(table, this.config);
    }
}
class MySqlEnumColumn extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlEnumColumn";
    enumValues = this.config.enumValues;
    getSQLType() {
        return `enum(${this.enumValues.map((value)=>`'${value}'`).join(",")})`;
    }
}
class MySqlEnumObjectColumnBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlEnumObjectColumnBuilder";
    constructor(name, values){
        super(name, "string", "MySqlEnumObjectColumn");
        this.config.enumValues = values;
    }
    /** @internal */ build(table) {
        return new MySqlEnumObjectColumn(table, this.config);
    }
}
class MySqlEnumObjectColumn extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlEnumObjectColumn";
    enumValues = this.config.enumValues;
    getSQLType() {
        return `enum(${this.enumValues.map((value)=>`'${value}'`).join(",")})`;
    }
}
function mysqlEnum(a, b) {
    if (typeof a === "string" && Array.isArray(b) || Array.isArray(a)) {
        const name = typeof a === "string" && a.length > 0 ? a : "";
        const values = (typeof a === "string" ? b : a) ?? [];
        if (values.length === 0) {
            throw new Error(`You have an empty array for "${name}" enum values`);
        }
        return new MySqlEnumColumnBuilder(name, values);
    }
    if (typeof a === "string" && typeof b === "object" || typeof a === "object") {
        const name = typeof a === "object" ? "" : a;
        const values = typeof a === "object" ? Object.values(a) : typeof b === "object" ? Object.values(b) : [];
        if (values.length === 0) {
            throw new Error(`You have an empty array for "${name}" enum values`);
        }
        return new MySqlEnumObjectColumnBuilder(name, values);
    }
}
;
 //# sourceMappingURL=enum.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/float.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlFloat",
    ()=>MySqlFloat,
    "MySqlFloatBuilder",
    ()=>MySqlFloatBuilder,
    "float",
    ()=>float
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlFloatBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlFloatBuilder";
    constructor(name, config){
        super(name, "number", "MySqlFloat");
        this.config.precision = config?.precision;
        this.config.scale = config?.scale;
        this.config.unsigned = config?.unsigned;
    }
    /** @internal */ build(table) {
        return new MySqlFloat(table, this.config);
    }
}
class MySqlFloat extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlFloat";
    precision = this.config.precision;
    scale = this.config.scale;
    unsigned = this.config.unsigned;
    getSQLType() {
        let type = "";
        if (this.precision !== void 0 && this.scale !== void 0) {
            type += `float(${this.precision},${this.scale})`;
        } else if (this.precision === void 0) {
            type += "float";
        } else {
            type += `float(${this.precision})`;
        }
        return this.unsigned ? `${type} unsigned` : type;
    }
}
function float(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlFloatBuilder(name, config);
}
;
 //# sourceMappingURL=float.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/int.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlInt",
    ()=>MySqlInt,
    "MySqlIntBuilder",
    ()=>MySqlIntBuilder,
    "int",
    ()=>int
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlIntBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlIntBuilder";
    constructor(name, config){
        super(name, "number", "MySqlInt");
        this.config.unsigned = config ? config.unsigned : false;
    }
    /** @internal */ build(table) {
        return new MySqlInt(table, this.config);
    }
}
class MySqlInt extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlInt";
    getSQLType() {
        return `int${this.config.unsigned ? " unsigned" : ""}`;
    }
    mapFromDriverValue(value) {
        if (typeof value === "string") {
            return Number(value);
        }
        return value;
    }
}
function int(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlIntBuilder(name, config);
}
;
 //# sourceMappingURL=int.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/json.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlJson",
    ()=>MySqlJson,
    "MySqlJsonBuilder",
    ()=>MySqlJsonBuilder,
    "json",
    ()=>json
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
class MySqlJsonBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlJsonBuilder";
    constructor(name){
        super(name, "json", "MySqlJson");
    }
    /** @internal */ build(table) {
        return new MySqlJson(table, this.config);
    }
}
class MySqlJson extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlJson";
    getSQLType() {
        return "json";
    }
    mapToDriverValue(value) {
        return JSON.stringify(value);
    }
}
function json(name) {
    return new MySqlJsonBuilder(name ?? "");
}
;
 //# sourceMappingURL=json.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/mediumint.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlMediumInt",
    ()=>MySqlMediumInt,
    "MySqlMediumIntBuilder",
    ()=>MySqlMediumIntBuilder,
    "mediumint",
    ()=>mediumint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlMediumIntBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlMediumIntBuilder";
    constructor(name, config){
        super(name, "number", "MySqlMediumInt");
        this.config.unsigned = config ? config.unsigned : false;
    }
    /** @internal */ build(table) {
        return new MySqlMediumInt(table, this.config);
    }
}
class MySqlMediumInt extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlMediumInt";
    getSQLType() {
        return `mediumint${this.config.unsigned ? " unsigned" : ""}`;
    }
    mapFromDriverValue(value) {
        if (typeof value === "string") {
            return Number(value);
        }
        return value;
    }
}
function mediumint(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlMediumIntBuilder(name, config);
}
;
 //# sourceMappingURL=mediumint.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/real.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlReal",
    ()=>MySqlReal,
    "MySqlRealBuilder",
    ()=>MySqlRealBuilder,
    "real",
    ()=>real
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlRealBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlRealBuilder";
    constructor(name, config){
        super(name, "number", "MySqlReal");
        this.config.precision = config?.precision;
        this.config.scale = config?.scale;
    }
    /** @internal */ build(table) {
        return new MySqlReal(table, this.config);
    }
}
class MySqlReal extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlReal";
    precision = this.config.precision;
    scale = this.config.scale;
    getSQLType() {
        if (this.precision !== void 0 && this.scale !== void 0) {
            return `real(${this.precision}, ${this.scale})`;
        } else if (this.precision === void 0) {
            return "real";
        } else {
            return `real(${this.precision})`;
        }
    }
}
function real(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlRealBuilder(name, config);
}
;
 //# sourceMappingURL=real.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/serial.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlSerial",
    ()=>MySqlSerial,
    "MySqlSerialBuilder",
    ()=>MySqlSerialBuilder,
    "serial",
    ()=>serial
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
class MySqlSerialBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlSerialBuilder";
    constructor(name){
        super(name, "number", "MySqlSerial");
        this.config.hasDefault = true;
        this.config.autoIncrement = true;
    }
    /** @internal */ build(table) {
        return new MySqlSerial(table, this.config);
    }
}
class MySqlSerial extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlSerial";
    getSQLType() {
        return "serial";
    }
    mapFromDriverValue(value) {
        if (typeof value === "string") {
            return Number(value);
        }
        return value;
    }
}
function serial(name) {
    return new MySqlSerialBuilder(name ?? "");
}
;
 //# sourceMappingURL=serial.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/smallint.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlSmallInt",
    ()=>MySqlSmallInt,
    "MySqlSmallIntBuilder",
    ()=>MySqlSmallIntBuilder,
    "smallint",
    ()=>smallint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlSmallIntBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlSmallIntBuilder";
    constructor(name, config){
        super(name, "number", "MySqlSmallInt");
        this.config.unsigned = config ? config.unsigned : false;
    }
    /** @internal */ build(table) {
        return new MySqlSmallInt(table, this.config);
    }
}
class MySqlSmallInt extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlSmallInt";
    getSQLType() {
        return `smallint${this.config.unsigned ? " unsigned" : ""}`;
    }
    mapFromDriverValue(value) {
        if (typeof value === "string") {
            return Number(value);
        }
        return value;
    }
}
function smallint(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlSmallIntBuilder(name, config);
}
;
 //# sourceMappingURL=smallint.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/text.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlText",
    ()=>MySqlText,
    "MySqlTextBuilder",
    ()=>MySqlTextBuilder,
    "longtext",
    ()=>longtext,
    "mediumtext",
    ()=>mediumtext,
    "text",
    ()=>text,
    "tinytext",
    ()=>tinytext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlTextBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTextBuilder";
    constructor(name, textType, config){
        super(name, "string", "MySqlText");
        this.config.textType = textType;
        this.config.enumValues = config.enum;
    }
    /** @internal */ build(table) {
        return new MySqlText(table, this.config);
    }
}
class MySqlText extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlText";
    textType = this.config.textType;
    enumValues = this.config.enumValues;
    getSQLType() {
        return this.textType;
    }
}
function text(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlTextBuilder(name, "text", config);
}
function tinytext(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlTextBuilder(name, "tinytext", config);
}
function mediumtext(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlTextBuilder(name, "mediumtext", config);
}
function longtext(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlTextBuilder(name, "longtext", config);
}
;
 //# sourceMappingURL=text.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/time.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlTime",
    ()=>MySqlTime,
    "MySqlTimeBuilder",
    ()=>MySqlTimeBuilder,
    "time",
    ()=>time
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlTimeBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTimeBuilder";
    constructor(name, config){
        super(name, "string", "MySqlTime");
        this.config.fsp = config?.fsp;
    }
    /** @internal */ build(table) {
        return new MySqlTime(table, this.config);
    }
}
class MySqlTime extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTime";
    fsp = this.config.fsp;
    getSQLType() {
        const precision = this.fsp === void 0 ? "" : `(${this.fsp})`;
        return `time${precision}`;
    }
}
function time(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlTimeBuilder(name, config);
}
;
 //# sourceMappingURL=time.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/date.common.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDateBaseColumn",
    ()=>MySqlDateBaseColumn,
    "MySqlDateColumnBaseBuilder",
    ()=>MySqlDateColumnBaseBuilder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlDateColumnBaseBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateColumnBuilder";
    defaultNow() {
        return this.default(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`(now())`);
    }
    // "on update now" also adds an implicit default value to the column - https://dev.mysql.com/doc/refman/8.0/en/timestamp-initialization.html
    onUpdateNow() {
        this.config.hasOnUpdateNow = true;
        this.config.hasDefault = true;
        return this;
    }
}
class MySqlDateBaseColumn extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDateColumn";
    hasOnUpdateNow = this.config.hasOnUpdateNow;
}
;
 //# sourceMappingURL=date.common.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/timestamp.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlTimestamp",
    ()=>MySqlTimestamp,
    "MySqlTimestampBuilder",
    ()=>MySqlTimestampBuilder,
    "MySqlTimestampString",
    ()=>MySqlTimestampString,
    "MySqlTimestampStringBuilder",
    ()=>MySqlTimestampStringBuilder,
    "timestamp",
    ()=>timestamp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$date$2e$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/date.common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlTimestampBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$date$2e$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDateColumnBaseBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTimestampBuilder";
    constructor(name, config){
        super(name, "date", "MySqlTimestamp");
        this.config.fsp = config?.fsp;
    }
    /** @internal */ build(table) {
        return new MySqlTimestamp(table, this.config);
    }
}
class MySqlTimestamp extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$date$2e$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDateBaseColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTimestamp";
    fsp = this.config.fsp;
    getSQLType() {
        const precision = this.fsp === void 0 ? "" : `(${this.fsp})`;
        return `timestamp${precision}`;
    }
    mapFromDriverValue(value) {
        return /* @__PURE__ */ new Date(value + "+0000");
    }
    mapToDriverValue(value) {
        return value.toISOString().slice(0, -1).replace("T", " ");
    }
}
class MySqlTimestampStringBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$date$2e$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDateColumnBaseBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTimestampStringBuilder";
    constructor(name, config){
        super(name, "string", "MySqlTimestampString");
        this.config.fsp = config?.fsp;
    }
    /** @internal */ build(table) {
        return new MySqlTimestampString(table, this.config);
    }
}
class MySqlTimestampString extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$date$2e$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDateBaseColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTimestampString";
    fsp = this.config.fsp;
    getSQLType() {
        const precision = this.fsp === void 0 ? "" : `(${this.fsp})`;
        return `timestamp${precision}`;
    }
}
function timestamp(a, b = {}) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    if (config?.mode === "string") {
        return new MySqlTimestampStringBuilder(name, config);
    }
    return new MySqlTimestampBuilder(name, config);
}
;
 //# sourceMappingURL=timestamp.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/tinyint.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlTinyInt",
    ()=>MySqlTinyInt,
    "MySqlTinyIntBuilder",
    ()=>MySqlTinyIntBuilder,
    "tinyint",
    ()=>tinyint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlTinyIntBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilderWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTinyIntBuilder";
    constructor(name, config){
        super(name, "number", "MySqlTinyInt");
        this.config.unsigned = config ? config.unsigned : false;
    }
    /** @internal */ build(table) {
        return new MySqlTinyInt(table, this.config);
    }
}
class MySqlTinyInt extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnWithAutoIncrement"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTinyInt";
    getSQLType() {
        return `tinyint${this.config.unsigned ? " unsigned" : ""}`;
    }
    mapFromDriverValue(value) {
        if (typeof value === "string") {
            return Number(value);
        }
        return value;
    }
}
function tinyint(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlTinyIntBuilder(name, config);
}
;
 //# sourceMappingURL=tinyint.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/varbinary.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlVarBinary",
    ()=>MySqlVarBinary,
    "MySqlVarBinaryBuilder",
    ()=>MySqlVarBinaryBuilder,
    "varbinary",
    ()=>varbinary
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$buffer__$5b$external$5d$__$28$node$3a$buffer$2c$__cjs$29$__ = /*#__PURE__*/ __turbopack_context__.i("[externals]/node:buffer [external] (node:buffer, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlVarBinaryBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlVarBinaryBuilder";
    /** @internal */ constructor(name, config){
        super(name, "string", "MySqlVarBinary");
        this.config.length = config?.length;
    }
    /** @internal */ build(table) {
        return new MySqlVarBinary(table, this.config);
    }
}
class MySqlVarBinary extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlVarBinary";
    length = this.config.length;
    mapFromDriverValue(value) {
        if (typeof value === "string") return value;
        if (__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$buffer__$5b$external$5d$__$28$node$3a$buffer$2c$__cjs$29$__["Buffer"].isBuffer(value)) return value.toString();
        const str = [];
        for (const v of value){
            str.push(v === 49 ? "1" : "0");
        }
        return str.join("");
    }
    getSQLType() {
        return this.length === void 0 ? `varbinary` : `varbinary(${this.length})`;
    }
}
function varbinary(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlVarBinaryBuilder(name, config);
}
;
 //# sourceMappingURL=varbinary.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/varchar.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlVarChar",
    ()=>MySqlVarChar,
    "MySqlVarCharBuilder",
    ()=>MySqlVarCharBuilder,
    "varchar",
    ()=>varchar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
;
class MySqlVarCharBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlVarCharBuilder";
    /** @internal */ constructor(name, config){
        super(name, "string", "MySqlVarChar");
        this.config.length = config.length;
        this.config.enum = config.enum;
    }
    /** @internal */ build(table) {
        return new MySqlVarChar(table, this.config);
    }
}
class MySqlVarChar extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlVarChar";
    length = this.config.length;
    enumValues = this.config.enum;
    getSQLType() {
        return this.length === void 0 ? `varchar` : `varchar(${this.length})`;
    }
}
function varchar(a, b) {
    const { name, config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getColumnNameAndConfig"])(a, b);
    return new MySqlVarCharBuilder(name, config);
}
;
 //# sourceMappingURL=varchar.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/year.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlYear",
    ()=>MySqlYear,
    "MySqlYearBuilder",
    ()=>MySqlYearBuilder,
    "year",
    ()=>year
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
;
;
class MySqlYearBuilder extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumnBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlYearBuilder";
    constructor(name){
        super(name, "number", "MySqlYear");
    }
    /** @internal */ build(table) {
        return new MySqlYear(table, this.config);
    }
}
class MySqlYear extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlYear";
    getSQLType() {
        return `year`;
    }
}
function year(name) {
    return new MySqlYearBuilder(name ?? "");
}
;
 //# sourceMappingURL=year.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/all.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getMySqlColumnBuilders",
    ()=>getMySqlColumnBuilders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$bigint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/bigint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$binary$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/binary.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$boolean$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/boolean.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$char$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/char.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$custom$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/custom.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$date$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/date.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$datetime$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/datetime.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$decimal$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/decimal.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$double$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/double.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$enum$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/enum.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$float$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/float.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/int.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$json$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/json.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$mediumint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/mediumint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$real$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/real.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$serial$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/serial.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$smallint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/smallint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$text$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/text.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$time$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/time.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$timestamp$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/timestamp.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$tinyint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/tinyint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varbinary$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/varbinary.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/varchar.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$year$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/year.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function getMySqlColumnBuilders() {
    return {
        bigint: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$bigint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bigint"],
        binary: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$binary$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["binary"],
        boolean: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$boolean$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["boolean"],
        char: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$char$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["char"],
        customType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$custom$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["customType"],
        date: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$date$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["date"],
        datetime: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$datetime$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["datetime"],
        decimal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$decimal$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["decimal"],
        double: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$double$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["double"],
        mysqlEnum: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$enum$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mysqlEnum"],
        float: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$float$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["float"],
        int: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["int"],
        json: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$json$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["json"],
        mediumint: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$mediumint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mediumint"],
        real: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$real$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["real"],
        serial: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$serial$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["serial"],
        smallint: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$smallint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["smallint"],
        text: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$text$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["text"],
        time: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$time$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["time"],
        timestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$timestamp$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["timestamp"],
        tinyint: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$tinyint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["tinyint"],
        varbinary: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varbinary$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["varbinary"],
        varchar: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["varchar"],
        year: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$year$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["year"],
        longtext: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$text$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["longtext"],
        mediumtext: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$text$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mediumtext"],
        tinytext: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$text$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["tinytext"]
    };
}
;
 //# sourceMappingURL=all.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/table.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InlineForeignKeys",
    ()=>InlineForeignKeys,
    "MySqlTable",
    ()=>MySqlTable,
    "mysqlTable",
    ()=>mysqlTable,
    "mysqlTableCreator",
    ()=>mysqlTableCreator,
    "mysqlTableWithSchema",
    ()=>mysqlTableWithSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$all$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/all.js [middleware-edge] (ecmascript)");
;
;
;
const InlineForeignKeys = Symbol.for("drizzle:MySqlInlineForeignKeys");
class MySqlTable extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlTable";
    /** @internal */ static Symbol = Object.assign({}, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol, {
        InlineForeignKeys
    });
    /** @internal */ [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns];
    /** @internal */ [InlineForeignKeys] = [];
    /** @internal */ [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.ExtraConfigBuilder] = void 0;
}
function mysqlTableWithSchema(name, columns, extraConfig, schema, baseName = name) {
    const rawTable = new MySqlTable(name, schema, baseName);
    const parsedColumns = typeof columns === "function" ? columns((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$all$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getMySqlColumnBuilders"])()) : columns;
    const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase])=>{
        const colBuilder = colBuilderBase;
        colBuilder.setName(name2);
        const column = colBuilder.build(rawTable);
        rawTable[InlineForeignKeys].push(...colBuilder.buildForeignKeys(column, rawTable));
        return [
            name2,
            column
        ];
    }));
    const table = Object.assign(rawTable, builtColumns);
    table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns] = builtColumns;
    table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.ExtraConfigColumns] = builtColumns;
    if (extraConfig) {
        table[MySqlTable.Symbol.ExtraConfigBuilder] = extraConfig;
    }
    return table;
}
const mysqlTable = (name, columns, extraConfig)=>{
    return mysqlTableWithSchema(name, columns, extraConfig, void 0, name);
};
function mysqlTableCreator(customizeTableName) {
    return (name, columns, extraConfig)=>{
        return mysqlTableWithSchema(customizeTableName(name), columns, extraConfig, void 0, name);
    };
}
;
 //# sourceMappingURL=table.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/primary-keys.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PrimaryKey",
    ()=>PrimaryKey,
    "PrimaryKeyBuilder",
    ()=>PrimaryKeyBuilder,
    "primaryKey",
    ()=>primaryKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/table.js [middleware-edge] (ecmascript)");
;
;
function primaryKey(...config) {
    if (config[0].columns) {
        return new PrimaryKeyBuilder(config[0].columns, config[0].name);
    }
    return new PrimaryKeyBuilder(config);
}
class PrimaryKeyBuilder {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlPrimaryKeyBuilder";
    /** @internal */ columns;
    /** @internal */ name;
    constructor(columns, name){
        this.columns = columns;
        this.name = name;
    }
    /** @internal */ build(table) {
        return new PrimaryKey(table, this.columns, this.name);
    }
}
class PrimaryKey {
    constructor(table, columns, name){
        this.table = table;
        this.columns = columns;
        this.name = name;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlPrimaryKey";
    columns;
    name;
    getName() {
        return this.name ?? `${this.table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.Name]}_${this.columns.map((column)=>column.name).join("_")}_pk`;
    }
}
;
 //# sourceMappingURL=primary-keys.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/view-common.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlViewConfig",
    ()=>MySqlViewConfig
]);
const MySqlViewConfig = Symbol.for("drizzle:MySqlViewConfig");
;
 //# sourceMappingURL=view-common.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/utils.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "convertIndexToString",
    ()=>convertIndexToString,
    "extractUsedTable",
    ()=>extractUsedTable,
    "getTableConfig",
    ()=>getTableConfig,
    "getViewConfig",
    ()=>getViewConfig,
    "toArray",
    ()=>toArray
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/subquery.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/view-common.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$checks$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/checks.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$foreign$2d$keys$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/foreign-keys.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$indexes$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/indexes.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$primary$2d$keys$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/primary-keys.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$unique$2d$constraint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/unique-constraint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/view-common.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
function extractUsedTable(table) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"])) {
        return [
            `${table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.BaseName]}`
        ];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"])) {
        return table._.usedTables ?? [];
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"])) {
        return table.usedTables ?? [];
    }
    return [];
}
function getTableConfig(table) {
    const columns = Object.values(table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.Columns]);
    const indexes = [];
    const checks = [];
    const primaryKeys = [];
    const uniqueConstraints = [];
    const foreignKeys = Object.values(table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.InlineForeignKeys]);
    const name = table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Name];
    const schema = table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Schema];
    const baseName = table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.BaseName];
    const extraConfigBuilder = table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.ExtraConfigBuilder];
    if (extraConfigBuilder !== void 0) {
        const extraConfig = extraConfigBuilder(table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.Columns]);
        const extraValues = Array.isArray(extraConfig) ? extraConfig.flat(1) : Object.values(extraConfig);
        for (const builder of Object.values(extraValues)){
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(builder, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$indexes$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["IndexBuilder"])) {
                indexes.push(builder.build(table));
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(builder, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$checks$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["CheckBuilder"])) {
                checks.push(builder.build(table));
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(builder, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$unique$2d$constraint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["UniqueConstraintBuilder"])) {
                uniqueConstraints.push(builder.build(table));
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(builder, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$primary$2d$keys$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["PrimaryKeyBuilder"])) {
                primaryKeys.push(builder.build(table));
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(builder, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$foreign$2d$keys$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ForeignKeyBuilder"])) {
                foreignKeys.push(builder.build(table));
            }
        }
    }
    return {
        columns,
        indexes,
        foreignKeys,
        checks,
        primaryKeys,
        uniqueConstraints,
        name,
        schema,
        baseName
    };
}
function getViewConfig(view) {
    return {
        ...view[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ViewBaseConfig"]],
        ...view[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlViewConfig"]]
    };
}
function convertIndexToString(indexes) {
    return indexes.map((idx)=>{
        return typeof idx === "object" ? idx.config.name : idx;
    });
}
function toArray(value) {
    return Array.isArray(value) ? value : [
        value
    ];
}
;
 //# sourceMappingURL=utils.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/delete.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDeleteBase",
    ()=>MySqlDeleteBase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/query-promise.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/selection-proxy.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/utils.js [middleware-edge] (ecmascript)");
;
;
;
;
;
class MySqlDeleteBase extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["QueryPromise"] {
    constructor(table, session, dialect, withList){
        super();
        this.table = table;
        this.session = session;
        this.dialect = dialect;
        this.config = {
            table,
            withList
        };
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDelete";
    config;
    /**
   * Adds a `where` clause to the query.
   *
   * Calling this method will delete only those rows that fulfill a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/delete}
   *
   * @param where the `where` clause.
   *
   * @example
   * You can use conditional operators and `sql function` to filter the rows to be deleted.
   *
   * ```ts
   * // Delete all cars with green color
   * db.delete(cars).where(eq(cars.color, 'green'));
   * // or
   * db.delete(cars).where(sql`${cars.color} = 'green'`)
   * ```
   *
   * You can logically combine conditional operators with `and()` and `or()` operators:
   *
   * ```ts
   * // Delete all BMW cars with a green color
   * db.delete(cars).where(and(eq(cars.color, 'green'), eq(cars.brand, 'BMW')));
   *
   * // Delete all cars with the green or blue color
   * db.delete(cars).where(or(eq(cars.color, 'green'), eq(cars.color, 'blue')));
   * ```
   */ where(where) {
        this.config.where = where;
        return this;
    }
    orderBy(...columns) {
        if (typeof columns[0] === "function") {
            const orderBy = columns[0](new Proxy(this.config.table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns], new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                sqlAliasedBehavior: "alias",
                sqlBehavior: "sql"
            })));
            const orderByArray = Array.isArray(orderBy) ? orderBy : [
                orderBy
            ];
            this.config.orderBy = orderByArray;
        } else {
            const orderByArray = columns;
            this.config.orderBy = orderByArray;
        }
        return this;
    }
    limit(limit) {
        this.config.limit = limit;
        return this;
    }
    /** @internal */ getSQL() {
        return this.dialect.buildDeleteQuery(this.config);
    }
    toSQL() {
        const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
        return rest;
    }
    prepare() {
        return this.session.prepareQuery(this.dialect.sqlToQuery(this.getSQL()), this.config.returning, void 0, void 0, void 0, {
            type: "delete",
            tables: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["extractUsedTable"])(this.config.table)
        });
    }
    execute = (placeholderValues)=>{
        return this.prepare().execute(placeholderValues);
    };
    createIterator = ()=>{
        const self = this;
        return async function*(placeholderValues) {
            yield* self.prepare().iterator(placeholderValues);
        };
    };
    iterator = this.createIterator();
    $dynamic() {
        return this;
    }
}
;
 //# sourceMappingURL=delete.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/view-base.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlViewBase",
    ()=>MySqlViewBase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
;
;
class MySqlViewBase extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["View"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlViewBase";
}
;
 //# sourceMappingURL=view-base.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/dialect.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDialect",
    ()=>MySqlDialect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/alias.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$casing$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/casing.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/column.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/errors.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/relations.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/expressions/conditions.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/subquery.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/view-common.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/columns/common.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$view$2d$base$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/view-base.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
class MySqlDialect {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDialect";
    /** @internal */ casing;
    constructor(config){
        this.casing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$casing$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["CasingCache"](config?.casing);
    }
    async migrate(migrations, session, config) {
        const migrationsTable = config.migrationsTable ?? "__drizzle_migrations";
        const migrationTableCreate = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`
			create table if not exists ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(migrationsTable)} (
				id serial primary key,
				hash text not null,
				created_at bigint
			)
		`;
        await session.execute(migrationTableCreate);
        const dbMigrations = await session.all(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`select id, hash, created_at from ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(migrationsTable)} order by created_at desc limit 1`);
        const lastDbMigration = dbMigrations[0];
        await session.transaction(async (tx)=>{
            for (const migration of migrations){
                if (!lastDbMigration || Number(lastDbMigration.created_at) < migration.folderMillis) {
                    for (const stmt of migration.sql){
                        await tx.execute(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(stmt));
                    }
                    await tx.execute(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`insert into ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(migrationsTable)} (\`hash\`, \`created_at\`) values(${migration.hash}, ${migration.folderMillis})`);
                }
            }
        });
    }
    escapeName(name) {
        return `\`${name}\``;
    }
    escapeParam(_num) {
        return `?`;
    }
    escapeString(str) {
        return `'${str.replace(/'/g, "''")}'`;
    }
    buildWithCTE(queries) {
        if (!queries?.length) return void 0;
        const withSqlChunks = [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`with `
        ];
        for (const [i, w] of queries.entries()){
            withSqlChunks.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(w._.alias)} as (${w._.sql})`);
            if (i < queries.length - 1) {
                withSqlChunks.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `);
            }
        }
        withSqlChunks.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` `);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(withSqlChunks);
    }
    buildDeleteQuery({ table, where, returning, withList, limit, orderBy }) {
        const withSql = this.buildWithCTE(withList);
        const returningSql = returning ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` returning ${this.buildSelection(returning, {
            isSingleTable: true
        })}` : void 0;
        const whereSql = where ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` where ${where}` : void 0;
        const orderBySql = this.buildOrderBy(orderBy);
        const limitSql = this.buildLimit(limit);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${withSql}delete from ${table}${whereSql}${orderBySql}${limitSql}${returningSql}`;
    }
    buildUpdateSet(table, set) {
        const tableColumns = table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns];
        const columnNames = Object.keys(tableColumns).filter((colName)=>set[colName] !== void 0 || tableColumns[colName]?.onUpdateFn !== void 0);
        const setSize = columnNames.length;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(columnNames.flatMap((colName, i)=>{
            const col = tableColumns[colName];
            const onUpdateFnResult = col.onUpdateFn?.();
            const value = set[colName] ?? ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(onUpdateFnResult, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"]) ? onUpdateFnResult : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].param(onUpdateFnResult, col));
            const res = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(this.casing.getColumnCasing(col))} = ${value}`;
            if (i < setSize - 1) {
                return [
                    res,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(", ")
                ];
            }
            return [
                res
            ];
        }));
    }
    buildUpdateQuery({ table, set, where, returning, withList, limit, orderBy }) {
        const withSql = this.buildWithCTE(withList);
        const setSql = this.buildUpdateSet(table, set);
        const returningSql = returning ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` returning ${this.buildSelection(returning, {
            isSingleTable: true
        })}` : void 0;
        const whereSql = where ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` where ${where}` : void 0;
        const orderBySql = this.buildOrderBy(orderBy);
        const limitSql = this.buildLimit(limit);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${withSql}update ${table} set ${setSql}${whereSql}${orderBySql}${limitSql}${returningSql}`;
    }
    /**
   * Builds selection SQL with provided fields/expressions
   *
   * Examples:
   *
   * `select <selection> from`
   *
   * `insert ... returning <selection>`
   *
   * If `isSingleTable` is true, then columns won't be prefixed with table name
   */ buildSelection(fields, { isSingleTable = false } = {}) {
        const columnsLen = fields.length;
        const chunks = fields.flatMap(({ field }, i)=>{
            const chunk = [];
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased) && field.isSelectionField) {
                chunk.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(field.fieldAlias));
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"])) {
                const query = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased) ? field.sql : field;
                if (isSingleTable) {
                    chunk.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"](query.queryChunks.map((c)=>{
                        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(c, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"])) {
                            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(this.casing.getColumnCasing(c));
                        }
                        return c;
                    })));
                } else {
                    chunk.push(query);
                }
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased)) {
                    chunk.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` as ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(field.fieldAlias)}`);
                }
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"])) {
                if (isSingleTable) {
                    chunk.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(this.casing.getColumnCasing(field)));
                } else {
                    chunk.push(field);
                }
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"])) {
                const entries = Object.entries(field._.selectedFields);
                if (entries.length === 1) {
                    const entry = entries[0][1];
                    const fieldDecoder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(entry, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"]) ? entry.decoder : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(entry, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) ? {
                        mapFromDriverValue: (v)=>entry.mapFromDriverValue(v)
                    } : entry.sql.decoder;
                    if (fieldDecoder) {
                        field._.sql.decoder = fieldDecoder;
                    }
                }
                chunk.push(field);
            }
            if (i < columnsLen - 1) {
                chunk.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `);
            }
            return chunk;
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(chunks);
    }
    buildLimit(limit) {
        return typeof limit === "object" || typeof limit === "number" && limit >= 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` limit ${limit}` : void 0;
    }
    buildOrderBy(orderBy) {
        return orderBy && orderBy.length > 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` order by ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(orderBy, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `)}` : void 0;
    }
    buildIndex({ indexes, indexFor }) {
        return indexes && indexes.length > 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(indexFor)} INDEX (${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(indexes.join(`, `))})` : void 0;
    }
    buildSelectQuery({ withList, fields, fieldsFlat, where, having, table, joins, orderBy, groupBy, limit, offset, lockingClause, distinct, setOperators, useIndex, forceIndex, ignoreIndex }) {
        const fieldsList = fieldsFlat ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["orderSelectedFields"])(fields);
        for (const f of fieldsList){
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(f.field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableName"])(f.field.table) !== ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"]) ? table._.alias : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$view$2d$base$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlViewBase"]) ? table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ViewBaseConfig"]].name : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"]) ? void 0 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableName"])(table)) && !((table2)=>joins?.some(({ alias })=>alias === (table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.IsAlias] ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableName"])(table2) : table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.BaseName])))(f.field.table)) {
                const tableName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableName"])(f.field.table);
                throw new Error(`Your "${f.path.join("->")}" field references a column "${tableName}"."${f.field.name}", but the table "${tableName}" is not part of the query! Did you forget to join it?`);
            }
        }
        const isSingleTable = !joins || joins.length === 0;
        const withSql = this.buildWithCTE(withList);
        const distinctSql = distinct ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` distinct` : void 0;
        const selection = this.buildSelection(fieldsList, {
            isSingleTable
        });
        const tableSql = (()=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"]) && table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.IsAlias]) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Schema] ?? "")}.`.if(table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Schema])}${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.OriginalName])} ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Name])}`;
            }
            return table;
        })();
        const joinsArray = [];
        if (joins) {
            for (const [index, joinMeta] of joins.entries()){
                if (index === 0) {
                    joinsArray.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` `);
                }
                const table2 = joinMeta.table;
                const lateralSql = joinMeta.lateral ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` lateral` : void 0;
                const onSql = joinMeta.on ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` on ${joinMeta.on}` : void 0;
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"])) {
                    const tableName = table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.Name];
                    const tableSchema = table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.Schema];
                    const origTableName = table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"].Symbol.OriginalName];
                    const alias = tableName === origTableName ? void 0 : joinMeta.alias;
                    const useIndexSql2 = this.buildIndex({
                        indexes: joinMeta.useIndex,
                        indexFor: "USE"
                    });
                    const forceIndexSql2 = this.buildIndex({
                        indexes: joinMeta.forceIndex,
                        indexFor: "FORCE"
                    });
                    const ignoreIndexSql2 = this.buildIndex({
                        indexes: joinMeta.ignoreIndex,
                        indexFor: "IGNORE"
                    });
                    joinsArray.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(joinMeta.joinType)} join${lateralSql} ${tableSchema ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(tableSchema)}.` : void 0}${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(origTableName)}${useIndexSql2}${forceIndexSql2}${ignoreIndexSql2}${alias && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(alias)}`}${onSql}`);
                } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["View"])) {
                    const viewName = table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ViewBaseConfig"]].name;
                    const viewSchema = table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ViewBaseConfig"]].schema;
                    const origViewName = table2[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ViewBaseConfig"]].originalName;
                    const alias = viewName === origViewName ? void 0 : joinMeta.alias;
                    joinsArray.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(joinMeta.joinType)} join${lateralSql} ${viewSchema ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(viewSchema)}.` : void 0}${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(origViewName)}${alias && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(alias)}`}${onSql}`);
                } else {
                    joinsArray.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(joinMeta.joinType)} join${lateralSql} ${table2}${onSql}`);
                }
                if (index < joins.length - 1) {
                    joinsArray.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` `);
                }
            }
        }
        const joinsSql = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(joinsArray);
        const whereSql = where ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` where ${where}` : void 0;
        const havingSql = having ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` having ${having}` : void 0;
        const orderBySql = this.buildOrderBy(orderBy);
        const groupBySql = groupBy && groupBy.length > 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` group by ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(groupBy, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `)}` : void 0;
        const limitSql = this.buildLimit(limit);
        const offsetSql = offset ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` offset ${offset}` : void 0;
        const useIndexSql = this.buildIndex({
            indexes: useIndex,
            indexFor: "USE"
        });
        const forceIndexSql = this.buildIndex({
            indexes: forceIndex,
            indexFor: "FORCE"
        });
        const ignoreIndexSql = this.buildIndex({
            indexes: ignoreIndex,
            indexFor: "IGNORE"
        });
        let lockingClausesSql;
        if (lockingClause) {
            const { config, strength } = lockingClause;
            lockingClausesSql = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` for ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(strength)}`;
            if (config.noWait) {
                lockingClausesSql.append(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` nowait`);
            } else if (config.skipLocked) {
                lockingClausesSql.append(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` skip locked`);
            }
        }
        const finalQuery = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${withSql}select${distinctSql} ${selection} from ${tableSql}${useIndexSql}${forceIndexSql}${ignoreIndexSql}${joinsSql}${whereSql}${groupBySql}${havingSql}${orderBySql}${limitSql}${offsetSql}${lockingClausesSql}`;
        if (setOperators.length > 0) {
            return this.buildSetOperations(finalQuery, setOperators);
        }
        return finalQuery;
    }
    buildSetOperations(leftSelect, setOperators) {
        const [setOperator, ...rest] = setOperators;
        if (!setOperator) {
            throw new Error("Cannot pass undefined values to any set operator");
        }
        if (rest.length === 0) {
            return this.buildSetOperationQuery({
                leftSelect,
                setOperator
            });
        }
        return this.buildSetOperations(this.buildSetOperationQuery({
            leftSelect,
            setOperator
        }), rest);
    }
    buildSetOperationQuery({ leftSelect, setOperator: { type, isAll, rightSelect, limit, orderBy, offset } }) {
        const leftChunk = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`(${leftSelect.getSQL()}) `;
        const rightChunk = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`(${rightSelect.getSQL()})`;
        let orderBySql;
        if (orderBy && orderBy.length > 0) {
            const orderByValues = [];
            for (const orderByUnit of orderBy){
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(orderByUnit, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"])) {
                    orderByValues.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(this.casing.getColumnCasing(orderByUnit)));
                } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(orderByUnit, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"])) {
                    for(let i = 0; i < orderByUnit.queryChunks.length; i++){
                        const chunk = orderByUnit.queryChunks[i];
                        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(chunk, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"])) {
                            orderByUnit.queryChunks[i] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(this.casing.getColumnCasing(chunk));
                        }
                    }
                    orderByValues.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${orderByUnit}`);
                } else {
                    orderByValues.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${orderByUnit}`);
                }
            }
            orderBySql = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` order by ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(orderByValues, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `)} `;
        }
        const limitSql = typeof limit === "object" || typeof limit === "number" && limit >= 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` limit ${limit}` : void 0;
        const operatorChunk = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(`${type} ${isAll ? "all " : ""}`);
        const offsetSql = offset ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` offset ${offset}` : void 0;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${leftChunk}${operatorChunk}${rightChunk}${orderBySql}${limitSql}${offsetSql}`;
    }
    buildInsertQuery({ table, values: valuesOrSelect, ignore, onConflict, select }) {
        const valuesSqlList = [];
        const columns = table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns];
        const colEntries = Object.entries(columns).filter(([_, col])=>!col.shouldDisableInsert());
        const insertOrder = colEntries.map(([, column])=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(this.casing.getColumnCasing(column)));
        const generatedIdsResponse = [];
        if (select) {
            const select2 = valuesOrSelect;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(select2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"])) {
                valuesSqlList.push(select2);
            } else {
                valuesSqlList.push(select2.getSQL());
            }
        } else {
            const values = valuesOrSelect;
            valuesSqlList.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw("values "));
            for (const [valueIndex, value] of values.entries()){
                const generatedIds = {};
                const valueList = [];
                for (const [fieldName, col] of colEntries){
                    const colValue = value[fieldName];
                    if (colValue === void 0 || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(colValue, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Param"]) && colValue.value === void 0) {
                        if (col.defaultFn !== void 0) {
                            const defaultFnResult = col.defaultFn();
                            generatedIds[fieldName] = defaultFnResult;
                            const defaultValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(defaultFnResult, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"]) ? defaultFnResult : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].param(defaultFnResult, col);
                            valueList.push(defaultValue);
                        } else if (!col.default && col.onUpdateFn !== void 0) {
                            const onUpdateFnResult = col.onUpdateFn();
                            const newValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(onUpdateFnResult, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"]) ? onUpdateFnResult : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].param(onUpdateFnResult, col);
                            valueList.push(newValue);
                        } else {
                            valueList.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`default`);
                        }
                    } else {
                        if (col.defaultFn && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(colValue, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Param"])) {
                            generatedIds[fieldName] = colValue.value;
                        }
                        valueList.push(colValue);
                    }
                }
                generatedIdsResponse.push(generatedIds);
                valuesSqlList.push(valueList);
                if (valueIndex < values.length - 1) {
                    valuesSqlList.push(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `);
                }
            }
        }
        const valuesSql = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(valuesSqlList);
        const ignoreSql = ignore ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` ignore` : void 0;
        const onConflictSql = onConflict ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]` on duplicate key ${onConflict}` : void 0;
        return {
            sql: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`insert${ignoreSql} into ${table} ${insertOrder} ${valuesSql}${onConflictSql}`,
            generatedIds: generatedIdsResponse
        };
    }
    sqlToQuery(sql2, invokeSource) {
        return sql2.toQuery({
            casing: this.casing,
            escapeName: this.escapeName,
            escapeParam: this.escapeParam,
            escapeString: this.escapeString,
            invokeSource
        });
    }
    buildRelationalQuery({ fullSchema, schema, tableNamesMap, table, tableConfig, queryConfig: config, tableAlias, nestedQueryRelation, joinOn }) {
        let selection = [];
        let limit, offset, orderBy, where;
        const joins = [];
        if (config === true) {
            const selectionEntries = Object.entries(tableConfig.columns);
            selection = selectionEntries.map(([key, value])=>({
                    dbKey: value.name,
                    tsKey: key,
                    field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(value, tableAlias),
                    relationTableTsKey: void 0,
                    isJson: false,
                    selection: []
                }));
        } else {
            const aliasedColumns = Object.fromEntries(Object.entries(tableConfig.columns).map(([key, value])=>[
                    key,
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(value, tableAlias)
                ]));
            if (config.where) {
                const whereSql = typeof config.where === "function" ? config.where(aliasedColumns, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getOperators"])()) : config.where;
                where = whereSql && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapColumnsInSQLToAlias"])(whereSql, tableAlias);
            }
            const fieldsSelection = [];
            let selectedColumns = [];
            if (config.columns) {
                let isIncludeMode = false;
                for (const [field, value] of Object.entries(config.columns)){
                    if (value === void 0) {
                        continue;
                    }
                    if (field in tableConfig.columns) {
                        if (!isIncludeMode && value === true) {
                            isIncludeMode = true;
                        }
                        selectedColumns.push(field);
                    }
                }
                if (selectedColumns.length > 0) {
                    selectedColumns = isIncludeMode ? selectedColumns.filter((c)=>config.columns?.[c] === true) : Object.keys(tableConfig.columns).filter((key)=>!selectedColumns.includes(key));
                }
            } else {
                selectedColumns = Object.keys(tableConfig.columns);
            }
            for (const field of selectedColumns){
                const column = tableConfig.columns[field];
                fieldsSelection.push({
                    tsKey: field,
                    value: column
                });
            }
            let selectedRelations = [];
            if (config.with) {
                selectedRelations = Object.entries(config.with).filter((entry)=>!!entry[1]).map(([tsKey, queryConfig])=>({
                        tsKey,
                        queryConfig,
                        relation: tableConfig.relations[tsKey]
                    }));
            }
            let extras;
            if (config.extras) {
                extras = typeof config.extras === "function" ? config.extras(aliasedColumns, {
                    sql: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]
                }) : config.extras;
                for (const [tsKey, value] of Object.entries(extras)){
                    fieldsSelection.push({
                        tsKey,
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapColumnsInAliasedSQLToAlias"])(value, tableAlias)
                    });
                }
            }
            for (const { tsKey, value } of fieldsSelection){
                selection.push({
                    dbKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased) ? value.fieldAlias : tableConfig.columns[tsKey].name,
                    tsKey,
                    field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(value, tableAlias) : value,
                    relationTableTsKey: void 0,
                    isJson: false,
                    selection: []
                });
            }
            let orderByOrig = typeof config.orderBy === "function" ? config.orderBy(aliasedColumns, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getOrderByOperators"])()) : config.orderBy ?? [];
            if (!Array.isArray(orderByOrig)) {
                orderByOrig = [
                    orderByOrig
                ];
            }
            orderBy = orderByOrig.map((orderByValue)=>{
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(orderByValue, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"])) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(orderByValue, tableAlias);
                }
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapColumnsInSQLToAlias"])(orderByValue, tableAlias);
            });
            limit = config.limit;
            offset = config.offset;
            for (const { tsKey: selectedRelationTsKey, queryConfig: selectedRelationConfigValue, relation } of selectedRelations){
                const normalizedRelation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["normalizeRelation"])(schema, tableNamesMap, relation);
                const relationTableName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableUniqueName"])(relation.referencedTable);
                const relationTableTsName = tableNamesMap[relationTableName];
                const relationTableAlias = `${tableAlias}_${selectedRelationTsKey}`;
                const joinOn2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["and"])(...normalizedRelation.fields.map((field2, i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["eq"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(normalizedRelation.references[i], relationTableAlias), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(field2, tableAlias))));
                const builtRelation = this.buildRelationalQuery({
                    fullSchema,
                    schema,
                    tableNamesMap,
                    table: fullSchema[relationTableTsName],
                    tableConfig: schema[relationTableTsName],
                    queryConfig: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(relation, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["One"]) ? selectedRelationConfigValue === true ? {
                        limit: 1
                    } : {
                        ...selectedRelationConfigValue,
                        limit: 1
                    } : selectedRelationConfigValue,
                    tableAlias: relationTableAlias,
                    joinOn: joinOn2,
                    nestedQueryRelation: relation
                });
                const field = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(relationTableAlias)}.${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier("data")}`.as(selectedRelationTsKey);
                joins.push({
                    on: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`true`,
                    table: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"](builtRelation.sql, {}, relationTableAlias),
                    alias: relationTableAlias,
                    joinType: "left",
                    lateral: true
                });
                selection.push({
                    dbKey: selectedRelationTsKey,
                    tsKey: selectedRelationTsKey,
                    field,
                    relationTableTsKey: relationTableTsName,
                    isJson: true,
                    selection: builtRelation.selection
                });
            }
        }
        if (selection.length === 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["DrizzleError"]({
                message: `No fields selected for table "${tableConfig.tsName}" ("${tableAlias}")`
            });
        }
        let result;
        where = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["and"])(joinOn, where);
        if (nestedQueryRelation) {
            let field = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`json_array(${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(selection.map(({ field: field2, tsKey, isJson })=>isJson ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(`${tableAlias}_${tsKey}`)}.${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier("data")}` : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased) ? field2.sql : field2), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `)})`;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(nestedQueryRelation, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Many"])) {
                field = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`coalesce(json_arrayagg(${field}), json_array())`;
            }
            const nestedSelection = [
                {
                    dbKey: "data",
                    tsKey: "data",
                    field: field.as("data"),
                    isJson: true,
                    relationTableTsKey: tableConfig.tsName,
                    selection
                }
            ];
            const needsSubquery = limit !== void 0 || offset !== void 0 || (orderBy?.length ?? 0) > 0;
            if (needsSubquery) {
                result = this.buildSelectQuery({
                    table: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTable"])(table, tableAlias),
                    fields: {},
                    fieldsFlat: [
                        {
                            path: [],
                            field: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw("*")
                        },
                        ...(orderBy?.length ?? 0) > 0 ? [
                            {
                                path: [],
                                field: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`row_number() over (order by ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(orderBy, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `)})`
                            }
                        ] : []
                    ],
                    where,
                    limit,
                    offset,
                    setOperators: []
                });
                where = void 0;
                limit = void 0;
                offset = void 0;
                orderBy = void 0;
            } else {
                result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTable"])(table, tableAlias);
            }
            result = this.buildSelectQuery({
                table: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(result, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"]) ? result : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"](result, {}, tableAlias),
                fields: {},
                fieldsFlat: nestedSelection.map(({ field: field2 })=>({
                        path: [],
                        field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(field2, tableAlias) : field2
                    })),
                joins,
                where,
                limit,
                offset,
                orderBy,
                setOperators: []
            });
        } else {
            result = this.buildSelectQuery({
                table: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTable"])(table, tableAlias),
                fields: {},
                fieldsFlat: selection.map(({ field })=>({
                        path: [],
                        field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(field, tableAlias) : field
                    })),
                joins,
                where,
                limit,
                offset,
                orderBy,
                setOperators: []
            });
        }
        return {
            tableTsKey: tableConfig.tsName,
            sql: result,
            selection
        };
    }
    buildRelationalQueryWithoutLateralSubqueries({ fullSchema, schema, tableNamesMap, table, tableConfig, queryConfig: config, tableAlias, nestedQueryRelation, joinOn }) {
        let selection = [];
        let limit, offset, orderBy = [], where;
        if (config === true) {
            const selectionEntries = Object.entries(tableConfig.columns);
            selection = selectionEntries.map(([key, value])=>({
                    dbKey: value.name,
                    tsKey: key,
                    field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(value, tableAlias),
                    relationTableTsKey: void 0,
                    isJson: false,
                    selection: []
                }));
        } else {
            const aliasedColumns = Object.fromEntries(Object.entries(tableConfig.columns).map(([key, value])=>[
                    key,
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(value, tableAlias)
                ]));
            if (config.where) {
                const whereSql = typeof config.where === "function" ? config.where(aliasedColumns, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getOperators"])()) : config.where;
                where = whereSql && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapColumnsInSQLToAlias"])(whereSql, tableAlias);
            }
            const fieldsSelection = [];
            let selectedColumns = [];
            if (config.columns) {
                let isIncludeMode = false;
                for (const [field, value] of Object.entries(config.columns)){
                    if (value === void 0) {
                        continue;
                    }
                    if (field in tableConfig.columns) {
                        if (!isIncludeMode && value === true) {
                            isIncludeMode = true;
                        }
                        selectedColumns.push(field);
                    }
                }
                if (selectedColumns.length > 0) {
                    selectedColumns = isIncludeMode ? selectedColumns.filter((c)=>config.columns?.[c] === true) : Object.keys(tableConfig.columns).filter((key)=>!selectedColumns.includes(key));
                }
            } else {
                selectedColumns = Object.keys(tableConfig.columns);
            }
            for (const field of selectedColumns){
                const column = tableConfig.columns[field];
                fieldsSelection.push({
                    tsKey: field,
                    value: column
                });
            }
            let selectedRelations = [];
            if (config.with) {
                selectedRelations = Object.entries(config.with).filter((entry)=>!!entry[1]).map(([tsKey, queryConfig])=>({
                        tsKey,
                        queryConfig,
                        relation: tableConfig.relations[tsKey]
                    }));
            }
            let extras;
            if (config.extras) {
                extras = typeof config.extras === "function" ? config.extras(aliasedColumns, {
                    sql: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]
                }) : config.extras;
                for (const [tsKey, value] of Object.entries(extras)){
                    fieldsSelection.push({
                        tsKey,
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapColumnsInAliasedSQLToAlias"])(value, tableAlias)
                    });
                }
            }
            for (const { tsKey, value } of fieldsSelection){
                selection.push({
                    dbKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased) ? value.fieldAlias : tableConfig.columns[tsKey].name,
                    tsKey,
                    field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(value, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(value, tableAlias) : value,
                    relationTableTsKey: void 0,
                    isJson: false,
                    selection: []
                });
            }
            let orderByOrig = typeof config.orderBy === "function" ? config.orderBy(aliasedColumns, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getOrderByOperators"])()) : config.orderBy ?? [];
            if (!Array.isArray(orderByOrig)) {
                orderByOrig = [
                    orderByOrig
                ];
            }
            orderBy = orderByOrig.map((orderByValue)=>{
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(orderByValue, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"])) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(orderByValue, tableAlias);
                }
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapColumnsInSQLToAlias"])(orderByValue, tableAlias);
            });
            limit = config.limit;
            offset = config.offset;
            for (const { tsKey: selectedRelationTsKey, queryConfig: selectedRelationConfigValue, relation } of selectedRelations){
                const normalizedRelation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["normalizeRelation"])(schema, tableNamesMap, relation);
                const relationTableName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableUniqueName"])(relation.referencedTable);
                const relationTableTsName = tableNamesMap[relationTableName];
                const relationTableAlias = `${tableAlias}_${selectedRelationTsKey}`;
                const joinOn2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["and"])(...normalizedRelation.fields.map((field2, i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["eq"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(normalizedRelation.references[i], relationTableAlias), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(field2, tableAlias))));
                const builtRelation = this.buildRelationalQueryWithoutLateralSubqueries({
                    fullSchema,
                    schema,
                    tableNamesMap,
                    table: fullSchema[relationTableTsName],
                    tableConfig: schema[relationTableTsName],
                    queryConfig: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(relation, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["One"]) ? selectedRelationConfigValue === true ? {
                        limit: 1
                    } : {
                        ...selectedRelationConfigValue,
                        limit: 1
                    } : selectedRelationConfigValue,
                    tableAlias: relationTableAlias,
                    joinOn: joinOn2,
                    nestedQueryRelation: relation
                });
                let fieldSql = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`(${builtRelation.sql})`;
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(relation, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Many"])) {
                    fieldSql = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`coalesce(${fieldSql}, json_array())`;
                }
                const field = fieldSql.as(selectedRelationTsKey);
                selection.push({
                    dbKey: selectedRelationTsKey,
                    tsKey: selectedRelationTsKey,
                    field,
                    relationTableTsKey: relationTableTsName,
                    isJson: true,
                    selection: builtRelation.selection
                });
            }
        }
        if (selection.length === 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["DrizzleError"]({
                message: `No fields selected for table "${tableConfig.tsName}" ("${tableAlias}"). You need to have at least one item in "columns", "with" or "extras". If you need to select all columns, omit the "columns" key or set it to undefined.`
            });
        }
        let result;
        where = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["and"])(joinOn, where);
        if (nestedQueryRelation) {
            let field = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`json_array(${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(selection.map(({ field: field2 })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlColumn"]) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].identifier(this.casing.getColumnCasing(field2)) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"].Aliased) ? field2.sql : field2), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `)})`;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(nestedQueryRelation, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Many"])) {
                field = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`json_arrayagg(${field})`;
            }
            const nestedSelection = [
                {
                    dbKey: "data",
                    tsKey: "data",
                    field,
                    isJson: true,
                    relationTableTsKey: tableConfig.tsName,
                    selection
                }
            ];
            const needsSubquery = limit !== void 0 || offset !== void 0 || orderBy.length > 0;
            if (needsSubquery) {
                result = this.buildSelectQuery({
                    table: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTable"])(table, tableAlias),
                    fields: {},
                    fieldsFlat: [
                        {
                            path: [],
                            field: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw("*")
                        },
                        ...orderBy.length > 0 ? [
                            {
                                path: [],
                                field: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`row_number() over (order by ${__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].join(orderBy, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`, `)})`
                            }
                        ] : []
                    ],
                    where,
                    limit,
                    offset,
                    setOperators: []
                });
                where = void 0;
                limit = void 0;
                offset = void 0;
                orderBy = void 0;
            } else {
                result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTable"])(table, tableAlias);
            }
            result = this.buildSelectQuery({
                table: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(result, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"]) ? result : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"](result, {}, tableAlias),
                fields: {},
                fieldsFlat: nestedSelection.map(({ field: field2 })=>({
                        path: [],
                        field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(field2, tableAlias) : field2
                    })),
                where,
                limit,
                offset,
                orderBy,
                setOperators: []
            });
        } else {
            result = this.buildSelectQuery({
                table: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTable"])(table, tableAlias),
                fields: {},
                fieldsFlat: selection.map(({ field })=>({
                        path: [],
                        field: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(field, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$column$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Column"]) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$alias$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["aliasedTableColumn"])(field, tableAlias) : field
                    })),
                where,
                limit,
                offset,
                orderBy,
                setOperators: []
            });
        }
        return {
            tableTsKey: tableConfig.tsName,
            sql: result,
            selection
        };
    }
}
;
 //# sourceMappingURL=dialect.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/select.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlSelectBase",
    ()=>MySqlSelectBase,
    "MySqlSelectBuilder",
    ()=>MySqlSelectBuilder,
    "MySqlSelectQueryBuilderBase",
    ()=>MySqlSelectQueryBuilderBase,
    "except",
    ()=>except,
    "exceptAll",
    ()=>exceptAll,
    "intersect",
    ()=>intersect,
    "intersectAll",
    ()=>intersectAll,
    "union",
    ()=>union,
    "unionAll",
    ()=>unionAll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$builders$2f$query$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/query-builders/query-builder.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/query-promise.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/selection-proxy.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/subquery.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/view-common.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$view$2d$base$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/view-base.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
class MySqlSelectBuilder {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlSelectBuilder";
    fields;
    session;
    dialect;
    withList = [];
    distinct;
    constructor(config){
        this.fields = config.fields;
        this.session = config.session;
        this.dialect = config.dialect;
        if (config.withList) {
            this.withList = config.withList;
        }
        this.distinct = config.distinct;
    }
    from(source, onIndex) {
        const isPartialSelect = !!this.fields;
        let fields;
        if (this.fields) {
            fields = this.fields;
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(source, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"])) {
            fields = Object.fromEntries(Object.keys(source._.selectedFields).map((key)=>[
                    key,
                    source[key]
                ]));
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(source, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$view$2d$base$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlViewBase"])) {
            fields = source[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ViewBaseConfig"]].selectedFields;
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(source, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"])) {
            fields = {};
        } else {
            fields = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableColumns"])(source);
        }
        let useIndex = [];
        let forceIndex = [];
        let ignoreIndex = [];
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(source, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"]) && onIndex && typeof onIndex !== "string") {
            if (onIndex.useIndex) {
                useIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["convertIndexToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["toArray"])(onIndex.useIndex));
            }
            if (onIndex.forceIndex) {
                forceIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["convertIndexToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["toArray"])(onIndex.forceIndex));
            }
            if (onIndex.ignoreIndex) {
                ignoreIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["convertIndexToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["toArray"])(onIndex.ignoreIndex));
            }
        }
        return new MySqlSelectBase({
            table: source,
            fields,
            isPartialSelect,
            session: this.session,
            dialect: this.dialect,
            withList: this.withList,
            distinct: this.distinct,
            useIndex,
            forceIndex,
            ignoreIndex
        });
    }
}
class MySqlSelectQueryBuilderBase extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$builders$2f$query$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["TypedQueryBuilder"] {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlSelectQueryBuilder";
    _;
    config;
    joinsNotNullableMap;
    tableName;
    isPartialSelect;
    /** @internal */ session;
    dialect;
    cacheConfig = void 0;
    usedTables = /* @__PURE__ */ new Set();
    constructor({ table, fields, isPartialSelect, session, dialect, withList, distinct, useIndex, forceIndex, ignoreIndex }){
        super();
        this.config = {
            withList,
            table,
            fields: {
                ...fields
            },
            distinct,
            setOperators: [],
            useIndex,
            forceIndex,
            ignoreIndex
        };
        this.isPartialSelect = isPartialSelect;
        this.session = session;
        this.dialect = dialect;
        this._ = {
            selectedFields: fields,
            config: this.config
        };
        this.tableName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableLikeName"])(table);
        this.joinsNotNullableMap = typeof this.tableName === "string" ? {
            [this.tableName]: true
        } : {};
        for (const item of (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["extractUsedTable"])(table))this.usedTables.add(item);
    }
    /** @internal */ getUsedTables() {
        return [
            ...this.usedTables
        ];
    }
    createJoin(joinType, lateral) {
        return (table, a, b)=>{
            const isCrossJoin = joinType === "cross";
            let on = isCrossJoin ? void 0 : a;
            const onIndex = isCrossJoin ? a : b;
            const baseTableName = this.tableName;
            const tableName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getTableLikeName"])(table);
            for (const item of (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["extractUsedTable"])(table))this.usedTables.add(item);
            if (typeof tableName === "string" && this.config.joins?.some((join)=>join.alias === tableName)) {
                throw new Error(`Alias "${tableName}" is already used in this query`);
            }
            if (!this.isPartialSelect) {
                if (Object.keys(this.joinsNotNullableMap).length === 1 && typeof baseTableName === "string") {
                    this.config.fields = {
                        [baseTableName]: this.config.fields
                    };
                }
                if (typeof tableName === "string" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"])) {
                    const selection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"]) ? table._.selectedFields : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["View"]) ? table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$view$2d$common$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ViewBaseConfig"]].selectedFields : table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns];
                    this.config.fields[tableName] = selection;
                }
            }
            if (typeof on === "function") {
                on = on(new Proxy(this.config.fields, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                    sqlAliasedBehavior: "sql",
                    sqlBehavior: "sql"
                })));
            }
            if (!this.config.joins) {
                this.config.joins = [];
            }
            let useIndex = [];
            let forceIndex = [];
            let ignoreIndex = [];
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(table, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlTable"]) && onIndex && typeof onIndex !== "string") {
                if (onIndex.useIndex) {
                    useIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["convertIndexToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["toArray"])(onIndex.useIndex));
                }
                if (onIndex.forceIndex) {
                    forceIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["convertIndexToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["toArray"])(onIndex.forceIndex));
                }
                if (onIndex.ignoreIndex) {
                    ignoreIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["convertIndexToString"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["toArray"])(onIndex.ignoreIndex));
                }
            }
            this.config.joins.push({
                on,
                table,
                joinType,
                alias: tableName,
                useIndex,
                forceIndex,
                ignoreIndex,
                lateral
            });
            if (typeof tableName === "string") {
                switch(joinType){
                    case "left":
                        {
                            this.joinsNotNullableMap[tableName] = false;
                            break;
                        }
                    case "right":
                        {
                            this.joinsNotNullableMap = Object.fromEntries(Object.entries(this.joinsNotNullableMap).map(([key])=>[
                                    key,
                                    false
                                ]));
                            this.joinsNotNullableMap[tableName] = true;
                            break;
                        }
                    case "cross":
                    case "inner":
                        {
                            this.joinsNotNullableMap[tableName] = true;
                            break;
                        }
                }
            }
            return this;
        };
    }
    /**
   * Executes a `left join` operation by adding another table to the current query.
   *
   * Calling this method associates each row of the table with the corresponding row from the joined table, if a match is found. If no matching row exists, it sets all columns of the joined table to null.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#left-join}
   *
   * @param table the table to join.
   * @param on the `on` clause.
   * @param onIndex index hint.
   *
   * @example
   *
   * ```ts
   * // Select all users and their pets
   * const usersWithPets: { user: User; pets: Pet | null; }[] = await db.select()
   *   .from(users)
   *   .leftJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number; petId: number | null; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .leftJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId with use index hint
   * const usersIdsAndPetIds: { userId: number; petId: number | null; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .leftJoin(pets, eq(users.id, pets.ownerId), {
   *     useIndex: ['pets_owner_id_index']
   * })
   * ```
   */ leftJoin = this.createJoin("left", false);
    /**
   * Executes a `left join lateral` operation by adding subquery to the current query.
   *
   * A `lateral` join allows the right-hand expression to refer to columns from the left-hand side.
   *
   * Calling this method associates each row of the table with the corresponding row from the joined table, if a match is found. If no matching row exists, it sets all columns of the joined table to null.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#left-join-lateral}
   *
   * @param table the subquery to join.
   * @param on the `on` clause.
   */ leftJoinLateral = this.createJoin("left", true);
    /**
   * Executes a `right join` operation by adding another table to the current query.
   *
   * Calling this method associates each row of the joined table with the corresponding row from the main table, if a match is found. If no matching row exists, it sets all columns of the main table to null.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#right-join}
   *
   * @param table the table to join.
   * @param on the `on` clause.
   * @param onIndex index hint.
   *
   * @example
   *
   * ```ts
   * // Select all users and their pets
   * const usersWithPets: { user: User | null; pets: Pet; }[] = await db.select()
   *   .from(users)
   *   .rightJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number | null; petId: number; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .rightJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId with use index hint
   * const usersIdsAndPetIds: { userId: number; petId: number | null; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .leftJoin(pets, eq(users.id, pets.ownerId), {
   *     useIndex: ['pets_owner_id_index']
   * })
   * ```
   */ rightJoin = this.createJoin("right", false);
    /**
   * Executes an `inner join` operation, creating a new table by combining rows from two tables that have matching values.
   *
   * Calling this method retrieves rows that have corresponding entries in both joined tables. Rows without matching entries in either table are excluded, resulting in a table that includes only matching pairs.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#inner-join}
   *
   * @param table the table to join.
   * @param on the `on` clause.
   * @param onIndex index hint.
   *
   * @example
   *
   * ```ts
   * // Select all users and their pets
   * const usersWithPets: { user: User; pets: Pet; }[] = await db.select()
   *   .from(users)
   *   .innerJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number; petId: number; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .innerJoin(pets, eq(users.id, pets.ownerId))
   *
   * // Select userId and petId with use index hint
   * const usersIdsAndPetIds: { userId: number; petId: number | null; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .leftJoin(pets, eq(users.id, pets.ownerId), {
   *     useIndex: ['pets_owner_id_index']
   * })
   * ```
   */ innerJoin = this.createJoin("inner", false);
    /**
   * Executes an `inner join lateral` operation, creating a new table by combining rows from two queries that have matching values.
   *
   * A `lateral` join allows the right-hand expression to refer to columns from the left-hand side.
   *
   * Calling this method retrieves rows that have corresponding entries in both joined tables. Rows without matching entries in either table are excluded, resulting in a table that includes only matching pairs.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#inner-join-lateral}
   *
   * @param table the subquery to join.
   * @param on the `on` clause.
   */ innerJoinLateral = this.createJoin("inner", true);
    /**
   * Executes a `cross join` operation by combining rows from two tables into a new table.
   *
   * Calling this method retrieves all rows from both main and joined tables, merging all rows from each table.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#cross-join}
   *
   * @param table the table to join.
   * @param onIndex index hint.
   *
   * @example
   *
   * ```ts
   * // Select all users, each user with every pet
   * const usersWithPets: { user: User; pets: Pet; }[] = await db.select()
   *   .from(users)
   *   .crossJoin(pets)
   *
   * // Select userId and petId
   * const usersIdsAndPetIds: { userId: number; petId: number; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .crossJoin(pets)
   *
   * // Select userId and petId with use index hint
   * const usersIdsAndPetIds: { userId: number; petId: number; }[] = await db.select({
   *   userId: users.id,
   *   petId: pets.id,
   * })
   *   .from(users)
   *   .crossJoin(pets, {
   *     useIndex: ['pets_owner_id_index']
   * })
   * ```
   */ crossJoin = this.createJoin("cross", false);
    /**
   * Executes a `cross join lateral` operation by combining rows from two queries into a new table.
   *
   * A `lateral` join allows the right-hand expression to refer to columns from the left-hand side.
   *
   * Calling this method retrieves all rows from both main and joined queries, merging all rows from each query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/joins#cross-join-lateral}
   *
   * @param table the query to join.
   */ crossJoinLateral = this.createJoin("cross", true);
    createSetOperator(type, isAll) {
        return (rightSelection)=>{
            const rightSelect = typeof rightSelection === "function" ? rightSelection(getMySqlSetOperators()) : rightSelection;
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["haveSameKeys"])(this.getSelectedFields(), rightSelect.getSelectedFields())) {
                throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
            }
            this.config.setOperators.push({
                type,
                isAll,
                rightSelect
            });
            return this;
        };
    }
    /**
   * Adds `union` set operator to the query.
   *
   * Calling this method will combine the result sets of the `select` statements and remove any duplicate rows that appear across them.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#union}
   *
   * @example
   *
   * ```ts
   * // Select all unique names from customers and users tables
   * await db.select({ name: users.name })
   *   .from(users)
   *   .union(
   *     db.select({ name: customers.name }).from(customers)
   *   );
   * // or
   * import { union } from 'drizzle-orm/mysql-core'
   *
   * await union(
   *   db.select({ name: users.name }).from(users),
   *   db.select({ name: customers.name }).from(customers)
   * );
   * ```
   */ union = this.createSetOperator("union", false);
    /**
   * Adds `union all` set operator to the query.
   *
   * Calling this method will combine the result-set of the `select` statements and keep all duplicate rows that appear across them.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#union-all}
   *
   * @example
   *
   * ```ts
   * // Select all transaction ids from both online and in-store sales
   * await db.select({ transaction: onlineSales.transactionId })
   *   .from(onlineSales)
   *   .unionAll(
   *     db.select({ transaction: inStoreSales.transactionId }).from(inStoreSales)
   *   );
   * // or
   * import { unionAll } from 'drizzle-orm/mysql-core'
   *
   * await unionAll(
   *   db.select({ transaction: onlineSales.transactionId }).from(onlineSales),
   *   db.select({ transaction: inStoreSales.transactionId }).from(inStoreSales)
   * );
   * ```
   */ unionAll = this.createSetOperator("union", true);
    /**
   * Adds `intersect` set operator to the query.
   *
   * Calling this method will retain only the rows that are present in both result sets and eliminate duplicates.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#intersect}
   *
   * @example
   *
   * ```ts
   * // Select course names that are offered in both departments A and B
   * await db.select({ courseName: depA.courseName })
   *   .from(depA)
   *   .intersect(
   *     db.select({ courseName: depB.courseName }).from(depB)
   *   );
   * // or
   * import { intersect } from 'drizzle-orm/mysql-core'
   *
   * await intersect(
   *   db.select({ courseName: depA.courseName }).from(depA),
   *   db.select({ courseName: depB.courseName }).from(depB)
   * );
   * ```
   */ intersect = this.createSetOperator("intersect", false);
    /**
   * Adds `intersect all` set operator to the query.
   *
   * Calling this method will retain only the rows that are present in both result sets including all duplicates.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#intersect-all}
   *
   * @example
   *
   * ```ts
   * // Select all products and quantities that are ordered by both regular and VIP customers
   * await db.select({
   *   productId: regularCustomerOrders.productId,
   *   quantityOrdered: regularCustomerOrders.quantityOrdered
   * })
   * .from(regularCustomerOrders)
   * .intersectAll(
   *   db.select({
   *     productId: vipCustomerOrders.productId,
   *     quantityOrdered: vipCustomerOrders.quantityOrdered
   *   })
   *   .from(vipCustomerOrders)
   * );
   * // or
   * import { intersectAll } from 'drizzle-orm/mysql-core'
   *
   * await intersectAll(
   *   db.select({
   *     productId: regularCustomerOrders.productId,
   *     quantityOrdered: regularCustomerOrders.quantityOrdered
   *   })
   *   .from(regularCustomerOrders),
   *   db.select({
   *     productId: vipCustomerOrders.productId,
   *     quantityOrdered: vipCustomerOrders.quantityOrdered
   *   })
   *   .from(vipCustomerOrders)
   * );
   * ```
   */ intersectAll = this.createSetOperator("intersect", true);
    /**
   * Adds `except` set operator to the query.
   *
   * Calling this method will retrieve all unique rows from the left query, except for the rows that are present in the result set of the right query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#except}
   *
   * @example
   *
   * ```ts
   * // Select all courses offered in department A but not in department B
   * await db.select({ courseName: depA.courseName })
   *   .from(depA)
   *   .except(
   *     db.select({ courseName: depB.courseName }).from(depB)
   *   );
   * // or
   * import { except } from 'drizzle-orm/mysql-core'
   *
   * await except(
   *   db.select({ courseName: depA.courseName }).from(depA),
   *   db.select({ courseName: depB.courseName }).from(depB)
   * );
   * ```
   */ except = this.createSetOperator("except", false);
    /**
   * Adds `except all` set operator to the query.
   *
   * Calling this method will retrieve all rows from the left query, except for the rows that are present in the result set of the right query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/set-operations#except-all}
   *
   * @example
   *
   * ```ts
   * // Select all products that are ordered by regular customers but not by VIP customers
   * await db.select({
   *   productId: regularCustomerOrders.productId,
   *   quantityOrdered: regularCustomerOrders.quantityOrdered,
   * })
   * .from(regularCustomerOrders)
   * .exceptAll(
   *   db.select({
   *     productId: vipCustomerOrders.productId,
   *     quantityOrdered: vipCustomerOrders.quantityOrdered,
   *   })
   *   .from(vipCustomerOrders)
   * );
   * // or
   * import { exceptAll } from 'drizzle-orm/mysql-core'
   *
   * await exceptAll(
   *   db.select({
   *     productId: regularCustomerOrders.productId,
   *     quantityOrdered: regularCustomerOrders.quantityOrdered
   *   })
   *   .from(regularCustomerOrders),
   *   db.select({
   *     productId: vipCustomerOrders.productId,
   *     quantityOrdered: vipCustomerOrders.quantityOrdered
   *   })
   *   .from(vipCustomerOrders)
   * );
   * ```
   */ exceptAll = this.createSetOperator("except", true);
    /** @internal */ addSetOperators(setOperators) {
        this.config.setOperators.push(...setOperators);
        return this;
    }
    /**
   * Adds a `where` clause to the query.
   *
   * Calling this method will select only those rows that fulfill a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#filtering}
   *
   * @param where the `where` clause.
   *
   * @example
   * You can use conditional operators and `sql function` to filter the rows to be selected.
   *
   * ```ts
   * // Select all cars with green color
   * await db.select().from(cars).where(eq(cars.color, 'green'));
   * // or
   * await db.select().from(cars).where(sql`${cars.color} = 'green'`)
   * ```
   *
   * You can logically combine conditional operators with `and()` and `or()` operators:
   *
   * ```ts
   * // Select all BMW cars with a green color
   * await db.select().from(cars).where(and(eq(cars.color, 'green'), eq(cars.brand, 'BMW')));
   *
   * // Select all cars with the green or blue color
   * await db.select().from(cars).where(or(eq(cars.color, 'green'), eq(cars.color, 'blue')));
   * ```
   */ where(where) {
        if (typeof where === "function") {
            where = where(new Proxy(this.config.fields, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                sqlAliasedBehavior: "sql",
                sqlBehavior: "sql"
            })));
        }
        this.config.where = where;
        return this;
    }
    /**
   * Adds a `having` clause to the query.
   *
   * Calling this method will select only those rows that fulfill a specified condition. It is typically used with aggregate functions to filter the aggregated data based on a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#aggregations}
   *
   * @param having the `having` clause.
   *
   * @example
   *
   * ```ts
   * // Select all brands with more than one car
   * await db.select({
   * 	brand: cars.brand,
   * 	count: sql<number>`cast(count(${cars.id}) as int)`,
   * })
   *   .from(cars)
   *   .groupBy(cars.brand)
   *   .having(({ count }) => gt(count, 1));
   * ```
   */ having(having) {
        if (typeof having === "function") {
            having = having(new Proxy(this.config.fields, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                sqlAliasedBehavior: "sql",
                sqlBehavior: "sql"
            })));
        }
        this.config.having = having;
        return this;
    }
    groupBy(...columns) {
        if (typeof columns[0] === "function") {
            const groupBy = columns[0](new Proxy(this.config.fields, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                sqlAliasedBehavior: "alias",
                sqlBehavior: "sql"
            })));
            this.config.groupBy = Array.isArray(groupBy) ? groupBy : [
                groupBy
            ];
        } else {
            this.config.groupBy = columns;
        }
        return this;
    }
    orderBy(...columns) {
        if (typeof columns[0] === "function") {
            const orderBy = columns[0](new Proxy(this.config.fields, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                sqlAliasedBehavior: "alias",
                sqlBehavior: "sql"
            })));
            const orderByArray = Array.isArray(orderBy) ? orderBy : [
                orderBy
            ];
            if (this.config.setOperators.length > 0) {
                this.config.setOperators.at(-1).orderBy = orderByArray;
            } else {
                this.config.orderBy = orderByArray;
            }
        } else {
            const orderByArray = columns;
            if (this.config.setOperators.length > 0) {
                this.config.setOperators.at(-1).orderBy = orderByArray;
            } else {
                this.config.orderBy = orderByArray;
            }
        }
        return this;
    }
    /**
   * Adds a `limit` clause to the query.
   *
   * Calling this method will set the maximum number of rows that will be returned by this query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#limit--offset}
   *
   * @param limit the `limit` clause.
   *
   * @example
   *
   * ```ts
   * // Get the first 10 people from this query.
   * await db.select().from(people).limit(10);
   * ```
   */ limit(limit) {
        if (this.config.setOperators.length > 0) {
            this.config.setOperators.at(-1).limit = limit;
        } else {
            this.config.limit = limit;
        }
        return this;
    }
    /**
   * Adds an `offset` clause to the query.
   *
   * Calling this method will skip a number of rows when returning results from this query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#limit--offset}
   *
   * @param offset the `offset` clause.
   *
   * @example
   *
   * ```ts
   * // Get the 10th-20th people from this query.
   * await db.select().from(people).offset(10).limit(10);
   * ```
   */ offset(offset) {
        if (this.config.setOperators.length > 0) {
            this.config.setOperators.at(-1).offset = offset;
        } else {
            this.config.offset = offset;
        }
        return this;
    }
    /**
   * Adds a `for` clause to the query.
   *
   * Calling this method will specify a lock strength for this query that controls how strictly it acquires exclusive access to the rows being queried.
   *
   * See docs: {@link https://dev.mysql.com/doc/refman/8.0/en/innodb-locking-reads.html}
   *
   * @param strength the lock strength.
   * @param config the lock configuration.
   */ for(strength, config = {}) {
        this.config.lockingClause = {
            strength,
            config
        };
        return this;
    }
    /** @internal */ getSQL() {
        return this.dialect.buildSelectQuery(this.config);
    }
    toSQL() {
        const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
        return rest;
    }
    as(alias) {
        const usedTables = [];
        usedTables.push(...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["extractUsedTable"])(this.config.table));
        if (this.config.joins) {
            for (const it of this.config.joins)usedTables.push(...(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["extractUsedTable"])(it.table));
        }
        return new Proxy(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Subquery"](this.getSQL(), this.config.fields, alias, false, [
            ...new Set(usedTables)
        ]), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
            alias,
            sqlAliasedBehavior: "alias",
            sqlBehavior: "error"
        }));
    }
    /** @internal */ getSelectedFields() {
        return new Proxy(this.config.fields, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
            alias: this.tableName,
            sqlAliasedBehavior: "alias",
            sqlBehavior: "error"
        }));
    }
    $dynamic() {
        return this;
    }
    $withCache(config) {
        this.cacheConfig = config === void 0 ? {
            config: {},
            enable: true,
            autoInvalidate: true
        } : config === false ? {
            enable: false
        } : {
            enable: true,
            autoInvalidate: true,
            ...config
        };
        return this;
    }
}
class MySqlSelectBase extends MySqlSelectQueryBuilderBase {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlSelect";
    prepare() {
        if (!this.session) {
            throw new Error("Cannot execute a query on a query builder. Please use a database instance instead.");
        }
        const fieldsList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["orderSelectedFields"])(this.config.fields);
        const query = this.session.prepareQuery(this.dialect.sqlToQuery(this.getSQL()), fieldsList, void 0, void 0, void 0, {
            type: "select",
            tables: [
                ...this.usedTables
            ]
        }, this.cacheConfig);
        query.joinsNotNullableMap = this.joinsNotNullableMap;
        return query;
    }
    execute = (placeholderValues)=>{
        return this.prepare().execute(placeholderValues);
    };
    createIterator = ()=>{
        const self = this;
        return async function*(placeholderValues) {
            yield* self.prepare().iterator(placeholderValues);
        };
    };
    iterator = this.createIterator();
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["applyMixins"])(MySqlSelectBase, [
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["QueryPromise"]
]);
function createSetOperator(type, isAll) {
    return (leftSelect, rightSelect, ...restSelects)=>{
        const setOperators = [
            rightSelect,
            ...restSelects
        ].map((select)=>({
                type,
                isAll,
                rightSelect: select
            }));
        for (const setOperator of setOperators){
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["haveSameKeys"])(leftSelect.getSelectedFields(), setOperator.rightSelect.getSelectedFields())) {
                throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
            }
        }
        return leftSelect.addSetOperators(setOperators);
    };
}
const getMySqlSetOperators = ()=>({
        union,
        unionAll,
        intersect,
        intersectAll,
        except,
        exceptAll
    });
const union = createSetOperator("union", false);
const unionAll = createSetOperator("union", true);
const intersect = createSetOperator("intersect", false);
const intersectAll = createSetOperator("intersect", true);
const except = createSetOperator("except", false);
const exceptAll = createSetOperator("except", true);
;
 //# sourceMappingURL=select.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/query-builder.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QueryBuilder",
    ()=>QueryBuilder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$dialect$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/dialect.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/selection-proxy.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/subquery.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/select.js [middleware-edge] (ecmascript)");
;
;
;
;
;
class QueryBuilder {
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlQueryBuilder";
    dialect;
    dialectConfig;
    constructor(dialect){
        this.dialect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(dialect, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$dialect$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDialect"]) ? dialect : void 0;
        this.dialectConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(dialect, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$dialect$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDialect"]) ? void 0 : dialect;
    }
    $with = (alias, selection)=>{
        const queryBuilder = this;
        const as = (qb)=>{
            if (typeof qb === "function") {
                qb = qb(queryBuilder);
            }
            return new Proxy(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["WithSubquery"](qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                alias,
                sqlAliasedBehavior: "alias",
                sqlBehavior: "error"
            }));
        };
        return {
            as
        };
    };
    with(...queries) {
        const self = this;
        function select(fields) {
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
                fields: fields ?? void 0,
                session: void 0,
                dialect: self.getDialect(),
                withList: queries
            });
        }
        function selectDistinct(fields) {
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
                fields: fields ?? void 0,
                session: void 0,
                dialect: self.getDialect(),
                withList: queries,
                distinct: true
            });
        }
        return {
            select,
            selectDistinct
        };
    }
    select(fields) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
            fields: fields ?? void 0,
            session: void 0,
            dialect: this.getDialect()
        });
    }
    selectDistinct(fields) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
            fields: fields ?? void 0,
            session: void 0,
            dialect: this.getDialect(),
            distinct: true
        });
    }
    // Lazy load dialect to avoid circular dependency
    getDialect() {
        if (!this.dialect) {
            this.dialect = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$dialect$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDialect"](this.dialectConfig);
        }
        return this.dialect;
    }
}
;
 //# sourceMappingURL=query-builder.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/insert.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlInsertBase",
    ()=>MySqlInsertBase,
    "MySqlInsertBuilder",
    ()=>MySqlInsertBuilder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/query-promise.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$query$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/query-builder.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
;
class MySqlInsertBuilder {
    constructor(table, session, dialect){
        this.table = table;
        this.session = session;
        this.dialect = dialect;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlInsertBuilder";
    shouldIgnore = false;
    ignore() {
        this.shouldIgnore = true;
        return this;
    }
    values(values) {
        values = Array.isArray(values) ? values : [
            values
        ];
        if (values.length === 0) {
            throw new Error("values() must be called with at least one value");
        }
        const mappedValues = values.map((entry)=>{
            const result = {};
            const cols = this.table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns];
            for (const colKey of Object.keys(entry)){
                const colValue = entry[colKey];
                result[colKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(colValue, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"]) ? colValue : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Param"](colValue, cols[colKey]);
            }
            return result;
        });
        return new MySqlInsertBase(this.table, mappedValues, this.shouldIgnore, this.session, this.dialect);
    }
    select(selectQuery) {
        const select = typeof selectQuery === "function" ? selectQuery(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$query$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["QueryBuilder"]()) : selectQuery;
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["is"])(select, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SQL"]) && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["haveSameKeys"])(this.table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Columns"]], select._.selectedFields)) {
            throw new Error("Insert select error: selected fields are not the same or are in a different order compared to the table definition");
        }
        return new MySqlInsertBase(this.table, select, this.shouldIgnore, this.session, this.dialect, true);
    }
}
class MySqlInsertBase extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["QueryPromise"] {
    constructor(table, values, ignore, session, dialect, select){
        super();
        this.session = session;
        this.dialect = dialect;
        this.config = {
            table,
            values,
            select,
            ignore
        };
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlInsert";
    config;
    cacheConfig;
    /**
   * Adds an `on duplicate key update` clause to the query.
   *
   * Calling this method will update the row if any unique index conflicts. MySQL will automatically determine the conflict target based on the primary key and unique indexes.
   *
   * See docs: {@link https://orm.drizzle.team/docs/insert#on-duplicate-key-update}
   *
   * @param config The `set` clause
   *
   * @example
   * ```ts
   * await db.insert(cars)
   *   .values({ id: 1, brand: 'BMW'})
   *   .onDuplicateKeyUpdate({ set: { brand: 'Porsche' }});
   * ```
   *
   * While MySQL does not directly support doing nothing on conflict, you can perform a no-op by setting any column's value to itself and achieve the same effect:
   *
   * ```ts
   * import { sql } from 'drizzle-orm';
   *
   * await db.insert(cars)
   *   .values({ id: 1, brand: 'BMW' })
   *   .onDuplicateKeyUpdate({ set: { id: sql`id` } });
   * ```
   */ onDuplicateKeyUpdate(config) {
        const setSql = this.dialect.buildUpdateSet(this.config.table, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapUpdateSet"])(this.config.table, config.set));
        this.config.onConflict = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"]`update ${setSql}`;
        return this;
    }
    $returningId() {
        const returning = [];
        for (const [key, value] of Object.entries(this.config.table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns])){
            if (value.primary) {
                returning.push({
                    field: value,
                    path: [
                        key
                    ]
                });
            }
        }
        this.config.returning = returning;
        return this;
    }
    /** @internal */ getSQL() {
        return this.dialect.buildInsertQuery(this.config).sql;
    }
    toSQL() {
        const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
        return rest;
    }
    prepare() {
        const { sql: sql2, generatedIds } = this.dialect.buildInsertQuery(this.config);
        return this.session.prepareQuery(this.dialect.sqlToQuery(sql2), void 0, void 0, generatedIds, this.config.returning, {
            type: "insert",
            tables: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["extractUsedTable"])(this.config.table)
        }, this.cacheConfig);
    }
    execute = (placeholderValues)=>{
        return this.prepare().execute(placeholderValues);
    };
    createIterator = ()=>{
        const self = this;
        return async function*(placeholderValues) {
            yield* self.prepare().iterator(placeholderValues);
        };
    };
    iterator = this.createIterator();
    $dynamic() {
        return this;
    }
}
;
 //# sourceMappingURL=insert.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/update.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlUpdateBase",
    ()=>MySqlUpdateBase,
    "MySqlUpdateBuilder",
    ()=>MySqlUpdateBuilder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/query-promise.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/selection-proxy.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/table.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/utils.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/utils.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
class MySqlUpdateBuilder {
    constructor(table, session, dialect, withList){
        this.table = table;
        this.session = session;
        this.dialect = dialect;
        this.withList = withList;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlUpdateBuilder";
    set(values) {
        return new MySqlUpdateBase(this.table, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapUpdateSet"])(this.table, values), this.session, this.dialect, this.withList);
    }
}
class MySqlUpdateBase extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["QueryPromise"] {
    constructor(table, set, session, dialect, withList){
        super();
        this.session = session;
        this.dialect = dialect;
        this.config = {
            set,
            table,
            withList
        };
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlUpdate";
    config;
    cacheConfig;
    /**
   * Adds a 'where' clause to the query.
   *
   * Calling this method will update only those rows that fulfill a specified condition.
   *
   * See docs: {@link https://orm.drizzle.team/docs/update}
   *
   * @param where the 'where' clause.
   *
   * @example
   * You can use conditional operators and `sql function` to filter the rows to be updated.
   *
   * ```ts
   * // Update all cars with green color
   * db.update(cars).set({ color: 'red' })
   *   .where(eq(cars.color, 'green'));
   * // or
   * db.update(cars).set({ color: 'red' })
   *   .where(sql`${cars.color} = 'green'`)
   * ```
   *
   * You can logically combine conditional operators with `and()` and `or()` operators:
   *
   * ```ts
   * // Update all BMW cars with a green color
   * db.update(cars).set({ color: 'red' })
   *   .where(and(eq(cars.color, 'green'), eq(cars.brand, 'BMW')));
   *
   * // Update all cars with the green or blue color
   * db.update(cars).set({ color: 'red' })
   *   .where(or(eq(cars.color, 'green'), eq(cars.color, 'blue')));
   * ```
   */ where(where) {
        this.config.where = where;
        return this;
    }
    orderBy(...columns) {
        if (typeof columns[0] === "function") {
            const orderBy = columns[0](new Proxy(this.config.table[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$table$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Table"].Symbol.Columns], new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                sqlAliasedBehavior: "alias",
                sqlBehavior: "sql"
            })));
            const orderByArray = Array.isArray(orderBy) ? orderBy : [
                orderBy
            ];
            this.config.orderBy = orderByArray;
        } else {
            const orderByArray = columns;
            this.config.orderBy = orderByArray;
        }
        return this;
    }
    limit(limit) {
        this.config.limit = limit;
        return this;
    }
    /** @internal */ getSQL() {
        return this.dialect.buildUpdateQuery(this.config);
    }
    toSQL() {
        const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
        return rest;
    }
    prepare() {
        return this.session.prepareQuery(this.dialect.sqlToQuery(this.getSQL()), void 0, void 0, void 0, this.config.returning, {
            type: "insert",
            tables: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$utils$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["extractUsedTable"])(this.config.table)
        }, this.cacheConfig);
    }
    execute = (placeholderValues)=>{
        return this.prepare().execute(placeholderValues);
    };
    createIterator = ()=>{
        const self = this;
        return async function*(placeholderValues) {
            yield* self.prepare().iterator(placeholderValues);
        };
    };
    iterator = this.createIterator();
    $dynamic() {
        return this;
    }
}
;
 //# sourceMappingURL=update.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/query.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlRelationalQuery",
    ()=>MySqlRelationalQuery,
    "RelationalQueryBuilder",
    ()=>RelationalQueryBuilder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/query-promise.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/relations.js [middleware-edge] (ecmascript)");
;
;
;
class RelationalQueryBuilder {
    constructor(fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session, mode){
        this.fullSchema = fullSchema;
        this.schema = schema;
        this.tableNamesMap = tableNamesMap;
        this.table = table;
        this.tableConfig = tableConfig;
        this.dialect = dialect;
        this.session = session;
        this.mode = mode;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlRelationalQueryBuilder";
    findMany(config) {
        return new MySqlRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? config : {}, "many", this.mode);
    }
    findFirst(config) {
        return new MySqlRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? {
            ...config,
            limit: 1
        } : {
            limit: 1
        }, "first", this.mode);
    }
}
class MySqlRelationalQuery extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$query$2d$promise$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["QueryPromise"] {
    constructor(fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session, config, queryMode, mode){
        super();
        this.fullSchema = fullSchema;
        this.schema = schema;
        this.tableNamesMap = tableNamesMap;
        this.table = table;
        this.tableConfig = tableConfig;
        this.dialect = dialect;
        this.session = session;
        this.config = config;
        this.queryMode = queryMode;
        this.mode = mode;
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlRelationalQuery";
    prepare() {
        const { query, builtQuery } = this._toSQL();
        return this.session.prepareQuery(builtQuery, void 0, (rawRows)=>{
            const rows = rawRows.map((row)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["mapRelationalRow"])(this.schema, this.tableConfig, row, query.selection));
            if (this.queryMode === "first") {
                return rows[0];
            }
            return rows;
        });
    }
    _getQuery() {
        const query = this.mode === "planetscale" ? this.dialect.buildRelationalQueryWithoutLateralSubqueries({
            fullSchema: this.fullSchema,
            schema: this.schema,
            tableNamesMap: this.tableNamesMap,
            table: this.table,
            tableConfig: this.tableConfig,
            queryConfig: this.config,
            tableAlias: this.tableConfig.tsName
        }) : this.dialect.buildRelationalQuery({
            fullSchema: this.fullSchema,
            schema: this.schema,
            tableNamesMap: this.tableNamesMap,
            table: this.table,
            tableConfig: this.tableConfig,
            queryConfig: this.config,
            tableAlias: this.tableConfig.tsName
        });
        return query;
    }
    _toSQL() {
        const query = this._getQuery();
        const builtQuery = this.dialect.sqlToQuery(query.sql);
        return {
            builtQuery,
            query
        };
    }
    /** @internal */ getSQL() {
        return this._getQuery().sql;
    }
    toSQL() {
        return this._toSQL().builtQuery;
    }
    execute() {
        return this.prepare().execute();
    }
}
;
 //# sourceMappingURL=query.js.map
}),
"[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/db.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MySqlDatabase",
    ()=>MySqlDatabase,
    "withReplicas",
    ()=>withReplicas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/entity.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/selection-proxy.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/sql/sql.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/subquery.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$count$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/count.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$delete$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/delete.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$insert$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/insert.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/select.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$update$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/update.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$query$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/query-builder.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$query$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/drizzle-orm@0.45.1_@types+pg@8.16.0_postgres@3.4.8/node_modules/drizzle-orm/mysql-core/query-builders/query.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
;
class MySqlDatabase {
    constructor(dialect, session, schema, mode){
        this.dialect = dialect;
        this.session = session;
        this.mode = mode;
        this._ = schema ? {
            schema: schema.schema,
            fullSchema: schema.fullSchema,
            tableNamesMap: schema.tableNamesMap
        } : {
            schema: void 0,
            fullSchema: {},
            tableNamesMap: {}
        };
        this.query = {};
        if (this._.schema) {
            for (const [tableName, columns] of Object.entries(this._.schema)){
                this.query[tableName] = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$query$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["RelationalQueryBuilder"](schema.fullSchema, this._.schema, this._.tableNamesMap, schema.fullSchema[tableName], columns, dialect, session, this.mode);
            }
        }
        this.$cache = {
            invalidate: async (_params)=>{}
        };
    }
    static [__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$entity$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["entityKind"]] = "MySqlDatabase";
    query;
    /**
   * Creates a subquery that defines a temporary named result set as a CTE.
   *
   * It is useful for breaking down complex queries into simpler parts and for reusing the result set in subsequent parts of the query.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#with-clause}
   *
   * @param alias The alias for the subquery.
   *
   * Failure to provide an alias will result in a DrizzleTypeError, preventing the subquery from being referenced in other queries.
   *
   * @example
   *
   * ```ts
   * // Create a subquery with alias 'sq' and use it in the select query
   * const sq = db.$with('sq').as(db.select().from(users).where(eq(users.id, 42)));
   *
   * const result = await db.with(sq).select().from(sq);
   * ```
   *
   * To select arbitrary SQL values as fields in a CTE and reference them in other CTEs or in the main query, you need to add aliases to them:
   *
   * ```ts
   * // Select an arbitrary SQL value as a field in a CTE and reference it in the main query
   * const sq = db.$with('sq').as(db.select({
   *   name: sql<string>`upper(${users.name})`.as('name'),
   * })
   * .from(users));
   *
   * const result = await db.with(sq).select({ name: sq.name }).from(sq);
   * ```
   */ $with = (alias, selection)=>{
        const self = this;
        const as = (qb)=>{
            if (typeof qb === "function") {
                qb = qb(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$query$2d$builder$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["QueryBuilder"](self.dialect));
            }
            return new Proxy(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$subquery$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["WithSubquery"](qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$selection$2d$proxy$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SelectionProxyHandler"]({
                alias,
                sqlAliasedBehavior: "alias",
                sqlBehavior: "error"
            }));
        };
        return {
            as
        };
    };
    $count(source, filters) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$count$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlCountBuilder"]({
            source,
            filters,
            session: this.session
        });
    }
    $cache;
    /**
   * Incorporates a previously defined CTE (using `$with`) into the main query.
   *
   * This method allows the main query to reference a temporary named result set.
   *
   * See docs: {@link https://orm.drizzle.team/docs/select#with-clause}
   *
   * @param queries The CTEs to incorporate into the main query.
   *
   * @example
   *
   * ```ts
   * // Define a subquery 'sq' as a CTE using $with
   * const sq = db.$with('sq').as(db.select().from(users).where(eq(users.id, 42)));
   *
   * // Incorporate the CTE 'sq' into the main query and select from it
   * const result = await db.with(sq).select().from(sq);
   * ```
   */ with(...queries) {
        const self = this;
        function select(fields) {
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
                fields: fields ?? void 0,
                session: self.session,
                dialect: self.dialect,
                withList: queries
            });
        }
        function selectDistinct(fields) {
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
                fields: fields ?? void 0,
                session: self.session,
                dialect: self.dialect,
                withList: queries,
                distinct: true
            });
        }
        function update(table) {
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$update$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlUpdateBuilder"](table, self.session, self.dialect, queries);
        }
        function delete_(table) {
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$delete$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDeleteBase"](table, self.session, self.dialect, queries);
        }
        return {
            select,
            selectDistinct,
            update,
            delete: delete_
        };
    }
    select(fields) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
            fields: fields ?? void 0,
            session: this.session,
            dialect: this.dialect
        });
    }
    selectDistinct(fields) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$select$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlSelectBuilder"]({
            fields: fields ?? void 0,
            session: this.session,
            dialect: this.dialect,
            distinct: true
        });
    }
    /**
   * Creates an update query.
   *
   * Calling this method without `.where()` clause will update all rows in a table. The `.where()` clause specifies which rows should be updated.
   *
   * Use `.set()` method to specify which values to update.
   *
   * See docs: {@link https://orm.drizzle.team/docs/update}
   *
   * @param table The table to update.
   *
   * @example
   *
   * ```ts
   * // Update all rows in the 'cars' table
   * await db.update(cars).set({ color: 'red' });
   *
   * // Update rows with filters and conditions
   * await db.update(cars).set({ color: 'red' }).where(eq(cars.brand, 'BMW'));
   * ```
   */ update(table) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$update$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlUpdateBuilder"](table, this.session, this.dialect);
    }
    /**
   * Creates an insert query.
   *
   * Calling this method will create new rows in a table. Use `.values()` method to specify which values to insert.
   *
   * See docs: {@link https://orm.drizzle.team/docs/insert}
   *
   * @param table The table to insert into.
   *
   * @example
   *
   * ```ts
   * // Insert one row
   * await db.insert(cars).values({ brand: 'BMW' });
   *
   * // Insert multiple rows
   * await db.insert(cars).values([{ brand: 'BMW' }, { brand: 'Porsche' }]);
   * ```
   */ insert(table) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$insert$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlInsertBuilder"](table, this.session, this.dialect);
    }
    /**
   * Creates a delete query.
   *
   * Calling this method without `.where()` clause will delete all rows in a table. The `.where()` clause specifies which rows should be deleted.
   *
   * See docs: {@link https://orm.drizzle.team/docs/delete}
   *
   * @param table The table to delete from.
   *
   * @example
   *
   * ```ts
   * // Delete all rows in the 'cars' table
   * await db.delete(cars);
   *
   * // Delete rows with filters and conditions
   * await db.delete(cars).where(eq(cars.color, 'green'));
   * ```
   */ delete(table) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$query$2d$builders$2f$delete$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["MySqlDeleteBase"](table, this.session, this.dialect);
    }
    execute(query) {
        return this.session.execute(typeof query === "string" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$drizzle$2d$orm$40$0$2e$45$2e$1_$40$types$2b$pg$40$8$2e$16$2e$0_postgres$40$3$2e$4$2e$8$2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sql"].raw(query) : query.getSQL());
    }
    transaction(transaction, config) {
        return this.session.transaction(transaction, config);
    }
}
const withReplicas = (primary, replicas, getReplica = ()=>replicas[Math.floor(Math.random() * replicas.length)])=>{
    const select = (...args)=>getReplica(replicas).select(...args);
    const selectDistinct = (...args)=>getReplica(replicas).selectDistinct(...args);
    const $count = (...args)=>getReplica(replicas).$count(...args);
    const $with = (...args)=>getReplica(replicas).with(...args);
    const update = (...args)=>primary.update(...args);
    const insert = (...args)=>primary.insert(...args);
    const $delete = (...args)=>primary.delete(...args);
    const execute = (...args)=>primary.execute(...args);
    const transaction = (...args)=>primary.transaction(...args);
    return {
        ...primary,
        update,
        insert,
        delete: $delete,
        execute,
        transaction,
        $primary: primary,
        $replicas: replicas,
        select,
        selectDistinct,
        $count,
        with: $with,
        get query () {
            return getReplica(replicas).query;
        }
    };
};
;
 //# sourceMappingURL=db.js.map
}),
]);

//# sourceMappingURL=6c0ff_drizzle-orm_mysql-core_a6acd363._.js.map