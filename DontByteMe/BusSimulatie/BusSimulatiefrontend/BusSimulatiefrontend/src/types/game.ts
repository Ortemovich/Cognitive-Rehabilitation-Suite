export interface ReisRoute {
    bestemming: string;
    prijs: number;
    beschrijving: string;
}

export interface BetaalAntwoord {
    success: boolean;
    message: string;
}