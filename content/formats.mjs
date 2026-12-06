export const formats = [
  {
    slug: "sql-server", name: "Microsoft SQL Server", short: "SQL Server", files: ".mdf, .bak, .bacpac, .dacpac",
    title: "SQL Server Database Viewer for MDF, BAK, BACPAC and DACPAC",
    intro: "Open a Microsoft SQL Server database file or supported backup in your browser. Inspect tables, keys, views and stored procedure definitions without attaching the file to a live SQL Server instance.",
    tip: "Choose MDF for a supported primary data file, BAK for a supported backup, or BACPAC when you have a logical package with schema and data. A DACPAC is typically used for schema, so confirm whether it includes the data you need.",
    task: "Start with the Harborline Supply sample. Open dbo.Orders in Explorer, check its columns and browse the records. In Database Visualizer, follow its relationships to Customers and OrderItems.",
    limit: "Backup and file support depends on the source and features used. Validate exports with SQL Server for production use. The standalone MDF path supports a narrower set of objects than the optional Windows SQL Server LocalDB companion. Stored procedure definitions can be inspected without executing them in a SQL Server engine.",
    related: ["database-schema-visualization", "database-conversion", "sqlite"]
  },
  {
    slug: "sqlite", name: "SQLite", files: ".sqlite, .sqlite3, .db, .db3, .s3db",
    title: "SQLite Database Viewer and Editor",
    intro: "Open a SQLite database in your browser, inspect its tables and indexes, run read-only SQL, and export a new copy after workspace edits.",
    tip: "A .db suffix is shared by several file types. Use a file with the SQLite format signature or select SQLite if you know its source. If a live database uses write-ahead logging, create a consistent SQLite backup before copying it.",
    task: "Select a table in Explorer to search and filter records. Run a SELECT query, then use Designer to inspect keys and links. Choose SQLite in Export to save the workspace as a separate database file.",
    limit: "A copied main file may lack uncheckpointed transactions from its WAL. Validate the exported copy in your SQLite tooling before replacing a production file.",
    related: ["benchmarks", "database-design", "database-conversion"]
  },
  {
    slug: "postgresql", name: "PostgreSQL", files: "Plain SQL dumps, including gzip copies",
    title: "PostgreSQL SQL Dump Viewer",
    intro: "Open a PostgreSQL plain-text SQL dump to browse imported tables, inspect schema and run supported read queries in a local database workspace.",
    tip: "Use a plain-text pg_dump export. If you already have a PostgreSQL custom archive, use pg_restore to write a plain SQL file before opening it here. For a gzip copy, select the PostgreSQL format if the contents are ambiguous.",
    task: "Pick a table that was populated by the dump. Check row counts, column types and null values. In the Explorer query editor, select PostgreSQL SQL for supported joins, casts and pagination syntax.",
    limit: "PostgreSQL SQL queries run through a local translation layer. Server extensions, procedural code, proprietary archive formats and unsupported PostgreSQL syntax require PostgreSQL tooling.",
    related: ["mysql", "database-conversion", "database-schema-visualization"]
  },
  {
    slug: "mysql", name: "MySQL", files: "Plain MySQL SQL dumps",
    title: "MySQL SQL Dump Viewer",
    intro: "Inspect a MySQL SQL dump offline. Browse imported tables, search records and visualize the keys and relationships included in the dump.",
    tip: "Export schema and data in SQL format if you need both. Type and constraint details come from the DDL in the dump. A data-only dump may leave you without the relationship definitions you want to inspect.",
    task: "Select MySQL when opening the SQL file. Open a table in Explorer, then try a read-only SELECT with a LIMIT. Use Export to create a supported destination copy.",
    limit: "Supported MySQL syntax is translated for the local query workspace. Server settings, routines, custom functions and engine-specific behavior may require MySQL for verification.",
    related: ["mariadb", "postgresql", "database-conversion"]
  },
  {
    slug: "mariadb", name: "MariaDB", files: "Plain MariaDB SQL dumps",
    title: "MariaDB SQL Dump Viewer",
    intro: "Read a MariaDB SQL dump in your browser to review table definitions and records before restoring the export or moving data to another format.",
    tip: "Choose MariaDB for a dump produced by MariaDB. Use an export with table definitions and INSERT statements for schema and data inspection.",
    task: "Check a known table and its record count after opening the dump. Compare its keys and columns with the original schema before selecting it for export.",
    limit: "The query editor translates a supported subset of MariaDB SQL. Review version-specific DDL, routines and collations with the destination database before using the conversion.",
    related: ["mysql", "postgresql", "database-conversion"]
  },
  {
    slug: "oracle", name: "Oracle Database", files: ".sql and .ddl scripts",
    title: "Oracle SQL and DDL Script Viewer",
    intro: "Open Oracle Database SQL or DDL scripts to inspect supported table definitions and data inserts and review a local copy of the schema.",
    tip: "Use a text SQL or DDL export. Export table definitions and records as SQL if your source is a binary Oracle Data Pump .dmp file.",
    task: "Select Oracle Database, inspect fields such as VARCHAR2 and date columns, and compare record counts against a known source. Use Oracle SQL mode for supported read queries, including selected functions such as NVL.",
    limit: "Oracle PL/SQL, hierarchical queries and server packages need Oracle Database. Review types that require special handling, especially binary columns when exporting to Access SQL.",
    related: ["microsoft-access", "sql-server", "database-conversion"]
  },
  {
    slug: "microsoft-access", name: "Microsoft Access", files: ".accdb, .mdb",
    title: "Microsoft Access Database Viewer for ACCDB and MDB",
    intro: "Open a Microsoft Access ACCDB or MDB database to browse supported tables and records or move selected data into a different format.",
    tip: "Start with a local copy of the Access database. If it is a split database, use the backend file that contains the tables you need.",
    task: "Choose Microsoft Access, open a table in Explorer and inspect its columns. For a tabular export, select the objects and choose CSV, Excel or another supported target.",
    limit: "These workflows focus on database tables and supported metadata. Access forms, reports, VBA and linked data sources depend on the original application or database environment.",
    related: ["sqlite", "excel", "database-conversion"]
  },
  {
    slug: "duckdb", name: "DuckDB", files: ".duckdb, .parquet",
    title: "DuckDB Database and Parquet File Viewer",
    intro: "Open a DuckDB database or Parquet file locally. Explore tables and columns, preview records and copy results into another supported format.",
    tip: "Choose DuckDB for a native DuckDB database or a Parquet file. For a dataset split across files, identify the exact partition you want to inspect before import.",
    task: "Check how numeric and date columns are interpreted. Take a small result export first, then open it in the destination tool to verify that values carry across.",
    limit: "DuckDB SQL mode covers supported read-query syntax such as simple FROM-first queries. Check results in native DuckDB if your workflow depends on extensions or advanced query features.",
    related: ["sqlite", "csv", "database-viewers"]
  },
  {
    slug: "mongodb", name: "MongoDB", files: ".bson, JSON and MongoDB Extended JSON",
    title: "MongoDB BSON and Extended JSON Viewer",
    intro: "Inspect a MongoDB collection export in the browser. Browse records from BSON or Extended JSON and use supported MongoDB Query Language filters.",
    tip: "Select MongoDB for a collection export. For ordinary JSON without MongoDB type annotations, start with the JSON import instead.",
    task: "Open a collection and spot-check ObjectId, date and numeric fields. Try a supported find filter with a simple scalar value, choose a projection and inspect the resulting records.",
    limit: "The local MQL subset covers find-style reads. Server-side aggregation, some nested operators and exact decimal comparisons require checking in MongoDB.",
    related: ["json", "database-tools", "database-conversion"]
  },
  {
    slug: "csv", name: "CSV and TSV", short: "CSV / TSV", files: ".csv, .tsv",
    title: "CSV and TSV File Viewer and Query Guide",
    intro: "Browse CSV and TSV files as tables in your browser. Check headers, filter records, run queries on imported data and export the results.",
    tip: "Pick the CSV source for comma- or tab-delimited data. Check the header row and preview columns before relying on type detection.",
    task: "Inspect representative rows with embedded commas, blank values, leading zeros or multiline fields. Filter the grid or run a read query, then export a small result to verify its appearance in your destination.",
    limit: "Delimited files carry values and headers. Keys, indexes and relationships must be supplied separately when creating a relational destination.",
    related: ["excel", "duckdb", "database-conversion"]
  },
  {
    slug: "json", name: "JSON", files: ".json, .jsonl, .ndjson and gzip copies",
    title: "JSON and JSON Lines Data Viewer",
    intro: "Open JSON, JSON Lines, and NDJSON offline. JSON Visualizer maps nested objects and arrays and finds collections you can browse or edit in a grid.",
    tip: "Use JSON for ordinary objects, arrays and line-delimited JSON. Choose MongoDB when your file is a BSON or MongoDB Extended JSON collection export.",
    task: "Use Smart Analyzer to identify a record array and check which nested values became columns. Inspect a few samples in Code view before relying on a flattened export.",
    limit: "Fields and arrays can have different shapes across records. Confirm the selected columns represent the data you want. JSON Visualizer exports line-based inputs as a JSON array.",
    related: ["mongodb", "csv", "local-database-studio"]
  },
  {
    slug: "excel", name: "Microsoft Excel", short: "Excel", files: ".xlsx",
    title: "Excel XLSX Workbook Viewer for Database Workflows",
    intro: "Open Microsoft Excel XLSX workbooks in a browser database workspace. Browse sheet records, query imported tables and move data into a supported destination.",
    tip: "Use an XLSX copy with a clear header row and rectangular data. If you have an older XLS file, save it as XLSX in a spreadsheet application before importing.",
    task: "Check dates, blanks and identifiers with leading zeroes on a sample sheet. Compare a few rows after export to ensure that values and types meet the destination’s expectations.",
    limit: "Import and conversion focus on worksheet data. Review recalculation, styling, charts and macros in a spreadsheet application.",
    related: ["csv", "microsoft-access", "database-conversion"]
  }
];
