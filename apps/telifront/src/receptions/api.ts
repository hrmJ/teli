import { ReceptionType } from "@teli/contracts/receptions";
import { getAuthHeaders, keycloak } from "../auth/keycloak";
import { config } from "../config";
import { ReceptionForm } from "./ReceptionDialog/receptionFormReducer";

export async function saveReception(data: ReceptionForm, originalId: string) {
  if (!keycloak.token) throw new Error("Unauthenticated");
  const response = await fetch(`${config.apiUrl}/publications/${originalId}/receptions`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to save receptions : ${response.status}`);
  }
}

export async function unlinkReception(originalId: string, receptionId: string, receptionType: ReceptionType) {
  if (!keycloak.token) throw new Error("Unauthenticated");
  const response = await fetch(`${config.apiUrl}/publications/${originalId}/receptions/${receptionId}?receptionType=${receptionType}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...(await getAuthHeaders()),
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to unlink receptions : ${response.status}`);
  }
}
