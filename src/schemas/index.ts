import * as v from 'valibot'

export const QuoteSchema = v.object({
    quote: v.string(),
    author: v.string()
});

export type Quote = v.InferOutput<typeof QuoteSchema>


export const CatFactSchema = v.object({
    data: v.array(v.string())
});

export type CatFact = v.InferOutput<typeof CatFactSchema>

export const AdviseSchema = v.object({
    slip: v.object({
        advice: v.string()
    })
});

export type Advise = v.InferOutput<typeof AdviseSchema>

export const TranslationSchema = v.object({
    responseData: v.object({
        translatedText: v.string()
    })
});

export type Translation = v.InferOutput<typeof TranslationSchema>