import { ReactNode } from "react";

// Props for Table
interface TableProps {
  children: ReactNode; // Table content (thead, tbody, etc.)
  className?: string; // Optional className for styling
}

// Props for TableHeader
interface TableHeaderProps {
  children: ReactNode; // Header row(s)
  className?: string; // Optional className for styling
}

// Props for TableBody
interface TableBodyProps {
  children: ReactNode; // Body row(s)
  className?: string; // Optional className for styling
}

// Props for TableRow
interface TableRowProps {
  children: ReactNode; // Cells (th or td)
  className?: string; // Optional className for styling
}

// Props for TableCell
interface TableCellProps {
  children: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
}

// Table Component
const Table: React.FC<TableProps> = ({ children, className }) => {
  //return <table className={`min-w-full  ${className}`}>{children}</table>;
  return (
    // Wrapper chính - cho phép cuộn ngang trên mobile
    <div className="w-full overflow-x-auto text-mx-4 px-4 sm:-mx-0 sm:px-0">
      {/* Bảng thật bên trong */}
      <table
        className={`min-w-full divide-y divide-gray-200 ${className}`}
      >
        {children}
      </table>
    </div>
  );
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => {
  //return <thead className={className}>{children}</thead>;
  return (
    // <thead className={`bg-white dark:bg-gray-800 sticky top-0 z-10 ${className}`}>
    //   {children}
    // </thead>
    <thead className={`bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 ${className}`}>
      {/* <tr className=""> */}
        {children}
      {/* </tr> */}
    </thead>
  );
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({ children, className }) => {
  //return <tbody className={className}>{children}</tbody>;
  // return <tbody className={`bg-white divide-y divide-gray-200 ${className}`}>{children}</tbody>;
  return (
    <tbody className={`bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700 ${className}`}>
      {children}
    </tbody>
  );
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({ children, className }) => {
  //return <tr className={className}>{children}</tr>;
  // return (
  //   <tr className={`hover:bg-gray-50 ${className}`}>
  //     {children}
  //   </tr>
  // );
  return (
    <tr className={`hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${className}`}>
      {children}
    </tr>
  );
};

// TableCell Component
const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className,
}) => {
  // const CellTag = isHeader ? "th" : "td";
  // return <CellTag className={` ${className}`}>{children}</CellTag>;

  const CellTag = isHeader ? "th" : "td";
  // const baseClasses = isHeader
  //   ? "px-3 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider"
  //   : "px-3 py-4 text-sm text-gray-700 whitespace-nowrap";
  const baseClasses = isHeader
    ? "px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-700 dark:text-gray-300"
    : "px-4 py-4 text-sm text-gray-900 dark:text-gray-100 whitespace-nowrap";

  return <CellTag className={`${baseClasses} ${className}`}>{children}</CellTag>;
};

export { Table, TableHeader, TableBody, TableRow, TableCell };
