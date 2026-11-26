import { Outlet, createRootRoute } from "@tanstack/react-router";
import { Navigation } from "../components/Navigation";
import { useQuery } from "@tanstack/react-query";
import { getAuthorList } from "../authors/api";
import { AuthorContext } from "../authors/AuthorContext";
import { css } from "../../styled-system/css";
import { ErrorPage } from "../components/ErrorPage";

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: ErrorPage,
});

function RootComponent() {
  const {
    data: authorData,
    error: getAuthorListError,
    fetchStatus,
  } = useQuery({
    queryKey: ["authorNames"],
    queryFn: async () => {
      return getAuthorList();
    },
  });

  const authors = authorData?.authors ?? [];
  const authorMap = authorData?.authorMap ?? new Map();

  return (
    <div className={css({ background: "white", position: "relative" })}>
      <main
        className={css({
          background: "white",
          maxWidth: "70vw",
          margin: "auto",
          minHeight: "100vh",
        })}
      >
        <h1
          className={css({
            paddingLeft: "s10",
            fontSize: "s6",
            color: "grey5",
            marginBottom: "s4",
          })}
        >
          Tekstit <span className={css({ fontFamily: "Faster One" })}>liikkeessä</span>
        </h1>
        <Navigation />
        {getAuthorListError ? (
          <div
            className={css({
              padding: "s3",
              marginLeft: "s10",
              borderRadius: "sm",
              background: "rose.100",
            })}
          >
            Virhe ladattaessa tekijöiden tietoja. Tästä viestistä voi olla apua vian selvittämisessä:
            <code>{getAuthorListError.message}</code>
          </div>
        ) : null}
        <AuthorContext value={{ authors, authorMap }}>
          <Outlet />
        </AuthorContext>
      </main>
    </div>
  );
}
