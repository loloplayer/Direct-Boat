import type { Lang } from "./fleet";

export const charterDepositPercent = 30;

export const bookingPolicies: Record<Lang, { payment: string; weather: string }> = {
  "en": {
    "payment": `A booking is confirmed after availability approval with a ${charterDepositPercent}% deposit of the charter price. The remaining balance is paid on board on the day.`,
    "weather": "If the captain cancels for bad weather or safety, you choose either a full refund of your deposit or free rescheduling to another date."
  },
  "es": {
    "payment": `La reserva se confirma tras aceptar la disponibilidad con un depósito del ${charterDepositPercent}% del precio del charter. El saldo restante se paga a bordo el día de la salida.`,
    "weather": "Si el capitán cancela por mal tiempo o seguridad, tú eliges entre el reembolso íntegro del depósito o un cambio gratuito a otra fecha."
  },
  "fr": {
    "payment": `La réservation est confirmée après validation de la disponibilité avec un acompte de ${charterDepositPercent}% du prix du charter. Le solde est payé à bord le jour de la sortie.`,
    "weather": "Si le capitaine annule pour mauvais temps ou sécurité, vous choisissez entre le remboursement intégral de l'acompte et un report gratuit à une autre date."
  },
  "de": {
    "payment": `Die Buchung wird nach Zusage der Verfügbarkeit mit einer Anzahlung von ${charterDepositPercent}% des Charterpreises bestätigt. Den Restbetrag bezahlen Sie am Tag der Fahrt an Bord.`,
    "weather": "Sagt der Kapitän wegen schlechten Wetters oder aus Sicherheitsgründen ab, wählen Sie zwischen der vollständigen Erstattung Ihrer Anzahlung und einer kostenlosen Umbuchung auf ein anderes Datum."
  }
};

export const captainCancellationOptions = ["full-deposit-refund", "free-rescheduling"] as const;
