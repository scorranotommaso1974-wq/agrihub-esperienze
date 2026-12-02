import { RaccoltoClient } from "@/components/raccolto/RaccoltoClient";
import { RecensioniEsperienze } from "@/components/raccolto/RecensioniEsperienze";

export default function RaccoltoPage() {
  return (
    <>
      <RaccoltoClient />
      <RecensioniEsperienze />
    </>
  );
}
