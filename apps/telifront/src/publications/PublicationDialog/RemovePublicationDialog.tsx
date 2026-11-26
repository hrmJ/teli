import { useState } from "react";
import { css } from "../../../styled-system/css";
import { iconBtn, iconBtnPill } from "../../styles/button";
import { TrashIcon } from "@heroicons/react/24/solid";
import { Dialog } from "../../components/Dialog";
import { keycloak } from "../../auth/keycloak";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePublication } from "../api";
import { Spinner } from "../../components/Spinner";

export function RemovePublicationDialog({
  author,
  publication,
  parentId,
}: {
  author: { name: string; id: string };
  publication: { id: string; title?: string };
  parentId?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (id: string) => {
      return deletePublication(id);
    },
    onError: (e) => {
      console.log(e);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authorIndex"] });
      queryClient.invalidateQueries({ queryKey: ["authorDetails", author.name] });
      if (parentId) {
        queryClient.invalidateQueries({ queryKey: ["receptions", parentId] });
      }
      setIsOpen(false);
    },
  });

  if (mutation.isPending) {
    return <Spinner />;
  }

  return (
    <>
      {keycloak.authenticated ? (
        <button
          onClick={() => setIsOpen(true)}
          className={css(iconBtn, {
            color: "yellow.600",
            fontSize: "s2",
            padding: "s2",
            paddingLeft: "0",
          })}
        >
          <TrashIcon className={css({ width: "s3", height: "s3" })} />
          <div>Poista teos</div>
        </button>
      ) : null}
      {isOpen ? (
        <Dialog
          close={() => setIsOpen(false)}
          styles={css.raw({
            width: "s18",
            maxHeight: "80vh",
            overflow: "auto",
          })}
          noFooter
        >
          {mutation.isError ? (
            <div className={css({ fontSize: "s3", padding: "s3", borderRadius: "sm", background: "rose.100", marginBottom: "s2" })}>
              Poisto epäonnistui. Tästä virheviestistä voi olla apua vian selvittämisessä:
              <code>{mutation.error?.message}</code>
            </div>
          ) : null}

          <h2 className={css({ fontSize: "s7", color: "grey3" })}>Poistetaanko?</h2>
          <p className={css({ fontSize: "s3", color: "grey4", marginTop: "s4" })}>
            Tämä toiminto poistaa kokonaan teoksen {publication.title}.
          </p>
          <div className={css({ display: "flex", justifyContent: "right", gap: "s3", alignItems: "center", marginTop: "s7" })}>
            <button
              className={css(iconBtnPill, { fontSize: "s4", color: "grey1", border: "1px solid red" })}
              onClick={() => {
                setIsOpen(false);
              }}
            >
              Peruuta
            </button>
            <button
              className={css(iconBtnPill, { fontSize: "s4", background: "grey2", color: "white" })}
              onClick={() => {
                mutation.mutate(publication.id);
              }}
            >
              Poista
            </button>
          </div>
        </Dialog>
      ) : null}
    </>
  );
}
