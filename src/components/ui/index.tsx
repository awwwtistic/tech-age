const Table = ({ children }: React.PropsWithChildren) => (
  <div className="w-full overflow-auto">
    <table className="w-full caption-bottom text-sm">{children}</table>
  </div>
);
export const TableHeader = ({ children }: React.PropsWithChildren) => (
  <thead>{children}</thead>
);

export const TableBody = ({ children }: React.PropsWithChildren) => (
  <tbody>{children}</tbody>
);

export const TableRow = ({ children }: React.PropsWithChildren) => (
  <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
    {children}
  </tr>
);

export const TableHead = ({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) => (
  <th
    className={`h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 ${className}`}
  >
    {children}
  </th>
);

export const TableCell = ({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) => (
  <td className={`p-4 align-middle [&:has([role=checkbox])]:pr-0 ${className}`}>
    {children}
  </td>
);

// Card components defined inline
export const Card = ({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) => (
  <div
    className={`rounded-card border border-lineSoft bg-surface text-ink ${className}`}
  >
    {children}
  </div>
);

export const CardHeader = ({ children }: React.PropsWithChildren) => (
  <div className="flex flex-col space-y-1.5 p-6">{children}</div>
);

export const CardTitle = ({ children }: React.PropsWithChildren) => (
  <h3 className="text-xl font-medium leading-none tracking-tight text-ink">
    {children}
  </h3>
);

export const CardContent = ({ children }: React.PropsWithChildren) => (
  <div className="p-6 pt-0">{children}</div>
);

// Badge component defined inline
export const Badge = ({
  children,
  variant = "default",
}: React.PropsWithChildren<{
  variant?: "default" | "success" | "destructive";
}>) => {
  const variantClasses = {
    default: "bg-ink text-white",
    success: "bg-ink text-white",
    destructive: "bg-brandRed text-white",
  };
  return (
    <span
      className={`inline-flex items-center rounded-btn px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
};

export const Button = ({
  children,
  onClick,
  variant = "default",
  className = "",
}: React.PropsWithChildren<{
  onClick?: () => void;
  variant?: "default" | "delete" | "demo";
  className?: string;
}>) => {
  const baseClasses =
    "h-10 py-2 px-5 rounded-btn text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 inline-flex items-center gap-1 justify-center duration-300";

  const variantClasses = {
    default: "bg-ink text-white hover:bg-ink/80",
    delete: "bg-brandRed text-white hover:bg-brandRed/85",
    demo: "bg-ink text-white hover:bg-ink/80",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
export default Table;
