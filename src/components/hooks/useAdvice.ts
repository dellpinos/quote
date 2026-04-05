import { useState } from "react";
import axios from "axios";
import * as v from 'valibot';
import { type Advise, AdviseSchema } from "../../schemas";

export default function useAdvice() {
    const [advice, setAdvice] = useState<Advise | null>(null);

    // Adding date to be sure that every request it's different 
    const url = `https://api.adviceslip.com/advice?t=${new Date().getTime()}`;

    const fetchAdvice = async () => {

        try {
            const { data } = await axios(url);
            const result = v.safeParse(AdviseSchema, data);

            if (result.success) {
                setAdvice(result.output);
            } else {
                console.log(result.issues);
            }
        } catch (error) {
            console.error(error);
        }
    }

    return {
        advice,
        fetchAdvice
    }
}