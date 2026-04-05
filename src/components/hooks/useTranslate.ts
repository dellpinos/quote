import { useState } from "react";
import axios from "axios";
import * as v from 'valibot';
import { type Translation, TranslationSchema } from "../../schemas";

export default function useTranslate() {

    const [translation, setTranslation] = useState<Translation | null>(null);


    const fetchTranslation = async (text : string) => {
        try {
            const encodeText = encodeURIComponent(text);
            const url = `https://api.mymemory.translated.net/get?q=${encodeText}&langpair=en|es&de=${import.meta.env.VITE_EMAIL}`;
            const { data } = await axios(url);

            const result = v.safeParse(TranslationSchema, data);

            if( result.success) {
                setTranslation(result.output);
            } else {
                console.error(result.issues);
            }

        } catch (error) {
            console.error(error);
        }
    }

    return {
        translation,
        fetchTranslation
    }
}