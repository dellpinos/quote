import { useState } from "react";
import axios from "axios";
import * as v from 'valibot';
import { CatFactSchema, type CatFact } from "../../schemas";

export default function useCatFact() {
    const [catFact, setCatFact] = useState<CatFact | null>(null);

    const fetchCatFact = async (lang = "eng") => {
        const url = `https://meowfacts.herokuapp.com/?lang=${lang}`;

        try {
            const { data } = await axios(url);
            const result = v.safeParse(CatFactSchema, data);

            if(result.success) {
                setCatFact(result.output);
            } else {
                console.error(result.issues);
            }
        } catch (error) {
            console.error(error);
        }
    }

    return {
        catFact,
        fetchCatFact
    }
}