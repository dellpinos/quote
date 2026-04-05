import { useState } from "react";
import axios from "axios";
import { QuoteSchema, type Quote } from "../../schemas";
import * as v from 'valibot'

export default function useQuote() {
    const [quote, setQuote] = useState<Quote | null>(null);
    const url = "https://dummyjson.com/quotes/random";

    const fetchQuote = async () => {
        try {
            const { data } = await axios(url);
            const result = v.safeParse(QuoteSchema, data);

            if (result.success) {
                setQuote(result.output);
            } else {
                console.error(result.issues);
            }
        } catch (error) {
            console.error(error);
        }
    }

    return {
        quote,
        fetchQuote
    }
}