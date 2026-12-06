export const studio = "https://localdatabasestudio.com";
export const visualizer = "https://databasevisualizer.com";
export const org = "https://github.com/LocalStudioDownload";
export const repo = org + "/localstudiodownload.github.io";

export const pagingMetrics = [
  ["619 ms", "Fastest File Open", "Three runs ranged from 619 to 700 ms. Median 671 ms."],
  ["1.0 ms", "Median 50-Row Read", "2.4 ms at the 95th percentile across 180 page reads."],
  ["45.1 ms", "Median Seek to Grid Update", "72.6 ms at the 95th percentile across 105 seek gestures."]
];

export const images = {
  northwind: ["northwind-map.webp", "Northwind SQL Server schema map in Database Visualizer", "Northwind schema and application connections in Database Visualizer."],
  explorer: ["studio-explorer.jpg", "Local Database Studio Explorer with a query editor, SQL Server table catalog and populated result grid", "Explorer on the Harborline Supply SQL Server sample."],
  light: ["studio-order-records-light.jpg", "Local Database Studio showing Harborline Supply orders in the light theme", "Explorer with the Orders table open in the light theme."],
  designer: ["studio-query-designer.jpg", "Local Database Studio visual query designer with related Harborline Supply tables", "Visual query design with a saved Harborline Supply query."],
  export: ["studio-export.jpg", "Local Database Studio export workspace with tables, views and destination formats", "Choose objects and a destination in the Export workspace."],
  import: ["studio-import-formats.jpg", "Local Database Studio file picker with nine database engines and CSV, JSON and Excel", "Choose a format, drop a file, or try the built-in sample."],
  security: ["studio-security.jpg", "Local Database Studio Security panel with the local security check", "The application provides a local security check."],
  columns: ["studio-table-designer.jpg", "Local Database Studio table designer showing Orders columns, data types and the primary key", "Column and primary-key design for the Orders table."],
  relationship: ["studio-relationship-designer.jpg", "Local Database Studio drawing the foreign key between Orders and Customers", "The foreign key from Orders to Customers."],
  scale: ["studio-sqlite-five-million-orders.jpg", "Local Database Studio showing SQLite orders 4,999,951 through 5,000,000", "The final 50 rows of the Harbor Supply SQLite benchmark fixture."],
  table: ["visualizer-live-table.jpg", "Database Visualizer with the Harborline Supply Orders table open on the canvas", "A live Orders panel beside the schema on the canvas."],
  mapLight: ["visualizer-fitted-map.jpg", "Database Visualizer showing the Harborline Supply canvas and a live Orders panel in the light theme", "The Harborline Supply map with a live Orders panel in the light theme."],
  visualizerExport: ["visualizer-export-confirmed.jpg", "Database Visualizer Export workspace showing sample database objects and destination formats", "The Export workspace in Database Visualizer."]
};

export const guides = [
  {
    slug: "database-tools", label: "Database Tools", title: "Free Database Tools for Local Files",
    description: "Choose a free database tool to view files, query records, design schemas, visualize relationships or convert database formats on your device.",
    intro: "Pick a workflow and a file type. Local Database Studio gives you an Explorer, Query Editor, Designer and Export workspace. Database Visualizer puts the schema and live objects on an interactive canvas.",
    sections: [
      ["Choose a Workspace", "Use Studio to browse and edit imported records, run read queries and prepare a destination export. Use Visualizer when you need to trace how tables, keys and database objects fit together."],
      ["Start With Public Sample Data", "Both tools include a built-in SQL Server database named Harborline Supply. Open it to learn the workspace with a populated catalog, existing relationships, saved queries and sample records."]
    ],
    cards: ["database-viewers", "local-database-studio", "database-visualizer", "database-design", "database-schema-visualization", "database-conversion"],
    directory: true
  },
  {
    slug: "database-viewers", label: "Database File Viewers", title: "Free Database File Viewer Guide",
    description: "Find a local viewer for a SQL Server MDF or BAK, SQLite DB, Access MDB or ACCDB, SQL dump, BSON, DuckDB, Parquet or spreadsheet file.",
    intro: "Start with the format of the file you have. This guide covers database files, SQL dumps, document exports and spreadsheet data you can open from your device.",
    sections: [
      ["Find the File’s Source", "An MDF usually comes from SQL Server. An ACCDB or MDB usually comes from Access. A .db extension is ambiguous, and a .sql file could be a dump from several engines. Check which tool created it before importing."],
      ["Open the File", "Choose the matching format in Local Database Studio or drop it into the workspace for detection. Open a table to see its columns and rows. If names or types look unexpected, check how the source export was created."]
    ],
    image: "import", directory: true, cards: ["local-database-studio", "database-conversion", "privacy-and-security"]
  },
  {
    slug: "local-database-studio", label: "Local Database Studio", title: "Local Database Studio Workflow Guide",
    description: "Learn to open database files, explore tables, run read-only SQL, design tables and export data in Local Database Studio.",
    intro: "Use this walkthrough to go from a database file to a query result, a schema change or a new export in the standalone browser workspace.",
    action: [studio + "/app/?guide=sample", "Try Local Database Studio"],
    secondary: [studio + "/", "Official Product Site"],
    image: "designer",
    sections: [
      ["Open and Explore", "Open Harborline Supply from Try a Sample. In Explorer, choose dbo.Orders to see records alongside the object catalog. Search the grid, sort a column or use its filter button to narrow results."],
      ["Run a Read-Only Query", "Choose T-SQL for the SQL Server sample and run SELECT TOP 10 * FROM [Orders]; in the Query Editor. The local query engine translates supported syntax into SQLite operations. Open the result export menu to save the rows you need."],
      ["Design and Export", "Open Designer and choose Recent Customer Orders from the saved queries. Compare connected tables with the SQL and Results tabs. Use Export to save supported tables, views and other objects into a destination format. Check the export report for object coverage."],
      ["Work With JSON and Excel", "JSON opens with a grid and Code view. Use Smart Analyzer to identify records in arrays and select columns. Excel XLSX data can be imported as tables for browsing and queries."]
    ],
    gallery: ["export", "explorer", "light"],
    cards: ["database-viewers", "database-design", "database-conversion", "benchmarks"]
  },
  {
    slug: "database-visualizer", label: "Database Visualizer", title: "Database Visualizer Workflow Guide",
    description: "Follow database relationships on an interactive schema map, open live tables and queries, and save editable database diagrams.",
    intro: "Use Database Visualizer to trace how tables and queries fit together. Start with the sample, open a live table on the canvas, then save a map for later.",
    action: [visualizer + "/app/?guide=sample", "Try Database Visualizer"],
    secondary: [visualizer + "/", "Official Product Site"],
    image: "northwind",
    sections: [
      ["Open the Sample Schema", "Choose Try a Sample. In Schema Explorer, find Orders and identify which tables connect to it. Fit the canvas to see the larger layout and zoom back in to inspect individual keys."],
      ["Inspect Live Objects", "Open the Orders table panel from Schema Explorer to examine records alongside the map. Open a view or query panel to inspect its supported local results. Stored procedure panels can show the procedure definition."],
      ["Save the Diagram", "Use the canvas snapshot controls to save an image of the map. Save the editable layout as JSON when you want to reopen it. Use the separate Export workspace when you need to convert the database itself."]
    ],
    gallery: ["table", "mapLight", "visualizerExport"],
    cards: ["database-schema-visualization", "database-design", "database-conversion", "sql-server"]
  },
  {
    slug: "privacy-and-security", label: "Privacy and Security", title: "Work With Database Files Offline",
    description: "Understand local database processing, standalone HTML downloads, browser file permissions and what you need to work offline.",
    intro: "Local Database Studio and Database Visualizer process supported database files in your browser. Download the standalone HTML file if you need to use the workspace without a network connection.",
    image: "security",
    sections: [
      ["Prepare an Offline Copy", "Open the official product page, download the standalone HTML and keep it somewhere you can find it. Disconnect from the network, open the HTML in your browser and use Try a Sample to check the workspace."],
      ["Choose Files and Exports", "The browser gives the workspace access to files you select. Import and query operations use local processing. Treat exported files and map screenshots like any other copy of the source data."],
      ["Check Your Environment", "File picker and save behavior vary by browser. Browser extensions, synced folders and device backup tools are controlled separately from the database application."],
      ["Understand the Licensing", "The product sites publish their own Open Technology Movement Public License terms. See the product license before redistributing either standalone application."]
    ],
    links: [[studio + "/LICENSE.txt", "Local Database Studio License"], [visualizer + "/LICENSE.txt", "Database Visualizer License"]],
    cards: ["database-viewers", "local-database-studio", "database-visualizer"]
  },
  {
    slug: "database-schema-visualization", label: "Schema Visualization", title: "How To Visualize a Database Schema",
    description: "Read an interactive database schema diagram, follow foreign keys and inspect SQL Server tables beside a database map.",
    intro: "Start a schema review with one question, such as which tables tell you who placed an order and what they bought. An interactive diagram lets you follow the keys and check sample data as you go.",
    image: "northwind",
    sections: [
      ["Find the Central Table", "Open a supported database in Database Visualizer. In Harborline Supply begin with Orders, then follow its foreign keys to the customer side and the order-line side."],
      ["Check the Direction of Each Relationship", "Match the parent key to the child column. An order can have several order items. Joining Orders to OrderItems can therefore produce several rows for the same order."],
      ["Open a Related Object", "Use a live panel to inspect sample rows without losing your place. Save an image for a design review or save the editable map to continue working later."]
    ],
    cards: ["database-visualizer", "database-design", "sql-server"]
  },
  {
    slug: "database-design", label: "Database Design", title: "Visual Database Design and Query Building",
    description: "Design tables, primary keys and relationships and inspect joins in the Local Database Studio visual query workbench.",
    intro: "Use the database Designer to inspect table structure and build queries visually. Test a change against a sample or a workspace copy before exporting it.",
    image: "designer",
    sections: [
      ["Inspect Columns and Keys", "In Designer, open a table such as Orders. Check the column types, primary key and indexes. Inspect any foreign key before adding or changing a relationship."],
      ["Build and Review a Join", "Open the saved Recent Customer Orders query. Follow the join between Orders and Customers, inspect the generated or stored SQL, and compare the result with the original rows."],
      ["Review Before Export", "Save the desired table, view or procedure definition in the workspace and check the destination report during export. Different formats preserve different kinds of database objects."]
    ],
    gallery: ["columns", "relationship"],
    cards: ["local-database-studio", "database-schema-visualization", "database-conversion"]
  },
  {
    slug: "database-conversion", label: "Database Conversion", title: "How To Convert Between Database File Formats",
    description: "Use an offline database conversion workflow to move supported tables, rows and schemas between formats such as SQLite, SQL Server, SQL dumps, CSV and Excel.",
    intro: "The export format determines what comes across. Use the export report and a small test run to check records, column types, keys and views before converting a complete database.",
    image: "export",
    sections: [
      ["Identify Source and Destination", "Open the source in Studio or Visualizer. A SQLite database can be exported as a SQL Server BACPAC for evaluation. Use CSV or XLSX for tabular exchange, and a database format when you need supported keys and schema objects."],
      ["Export a Small Slice First", "Choose a table that includes representative dates, nulls, numeric data and identifiers. Select the destination and review its export options. Download the output and read the export report when included."],
      ["Verify in the Destination Tool", "Open the result in the target database or viewer. Compare table and row counts, spot-check values, and verify constraints and views you intend to use. Review vendor-specific SQL or types before migrating dependent applications."]
    ],
    cards: ["database-viewers", "sql-server", "sqlite"]
  },
  {
    slug: "benchmarks", label: "SQLite Paging Benchmark", title: "Open and Page Five Million SQLite Records",
    description: "Read the current Local Database Studio benchmark for opening a 731 MiB SQLite file and paging five million orders offline.",
    intro: "Local Database Studio opened a 731 MiB SQLite database with five million orders and read 50-row pages in milliseconds. We tested the current public standalone build offline in Microsoft Edge.",
    metrics: true,
    image: "scale",
    sections: [
      ["File Open", "The three measured opens took 619.4, 670.5 and 700.4 ms. Timing started when the test passed the SQLite file to the app’s file picker and ended when the Explorer workspace was ready."],
      ["Reading and Display", "The reader benchmark cycled through the first ten 50-row pages. The seek benchmark used Explorer’s range control to jump across the table and checked the row IDs in the grid, including the final page ending at order five million. The seek reader took 3.3 ms at the median and 9.3 ms at the 95th percentile. The grid-update timing includes the work after the reader returns."],
      ["Test Setup", "Measured December 6, 2026, in three fresh offline Microsoft Edge 158.0.4370.45 sessions on Windows with an Intel Core i5-1334U. The operating-system file cache was left enabled. The measured build matched the public download byte for byte. Times apply to this SQLite fixture and its indexed Orders table."]
    ],
    links: [["/evidence/sqlite-paging-2026-12-06.json", "Raw Timing Data and Build Checksum"]],
    cards: ["sqlite", "local-database-studio"]
  }
];
