import { Link, type ErrorComponentProps } from "@tanstack/react-router";
import { css } from "../../styled-system/css";
import { useState } from "react";
import { iconBtnPill, linkBtn } from "../styles/button";

export function ErrorPage({ error, reset }: ErrorComponentProps) {
  const [showStack, setShowStack] = useState(false);
  return (
    <div
      className={css({
        background: "white",
        maxWidth: "70vw",
        margin: "auto",

        "& a": {
          border: "1px solid",
          borderRadius: "4px",
          paddingLeft: "s5",
          paddingRight: "s5",
          paddingTop: "s2",
          paddingBottom: "s2",
          borderColor: "grey5",
          background: "white",
        },
      })}
    >
      <div className={css({ padding: "s8", borderRadius: "sm", background: "rose.100", marginTop: "s5" })}>
        Valitettavasti jokin meni pieleen. Tästä viestistä voi olla apua vian selvittämisessä:
        <div className={css({ marginTop: "s3", marginBottom: "s3" })}>
          <code>{error.message}</code>
        </div>
        <button className={css(linkBtn, { textDecoration: "underline" })} onClick={() => setShowStack(!showStack)}>
          {showStack ? "Piilota" : "Näytä"} tarkemmat virhetiedot
        </button>
        {showStack ? (
          <div className={css({ marginTop: "s3", marginBottom: "s3", background: "grey6", padding: "s3" })}>
            <code>{error.stack}</code>
          </div>
        ) : null}
        <div className={css({ marginTop: "s5", marginBottom: "s5" })}>
          <Link to="/">Palaa pääsivulle tästä</Link>
        </div>
      </div>
    </div>
  );
}
