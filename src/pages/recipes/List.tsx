import clsx from "clsx";
import React from "react";
import { selectVisibleRecipes } from "./recipesSlice";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { Link } from "react-router-dom";
import { StatusBlock } from "@/shared/ui/StatusBlock/StatusBlock";

function ListComponent({
  styles,
  status,
  resetSearch,
}: {
  styles: Record<string, string>;
  status: "idle" | "loading" | "succeeded" | "failed";
  resetSearch: () => void;
}) {
  const items = useAppSelector(selectVisibleRecipes);

  if (status === "succeeded" && items.length === 0)
    <StatusBlock
      variant="empty"
      title="No results"
      description="Try another search query."
      action={
        <button
          type="button"
          onClick={() => {
            resetSearch();
          }}
        >
          RESET SEARCH
        </button>
      }
    />;

  return (
    <ul className={styles.grid}>
      {items.map((r) => (
        <li key={r.id} className={clsx(styles.card)}>
          <Link to={`/recipes/${r.id}`} className={styles.cardLink}>
            <img
              className={styles.image}
              src={r.image}
              alt={r.name}
              //   loading="lazy"
            />
            <div className={styles.name}>{r.name}</div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const List = React.memo(ListComponent);

export default List;