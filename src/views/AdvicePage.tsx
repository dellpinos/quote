import { useEffect, useState } from "react"
import useTranslate from "../components/hooks/useTranslate";
import useAdvice from "../components/hooks/useAdvice";

export default function AdvicePage() {

    const [flag, setFlag] = useState(true);
    const { advice, fetchAdvice } = useAdvice();
    const { translation, fetchTranslation } = useTranslate();

    useEffect(() => {
        fetchAdvice()
    }, []);

    const changeText = () => {
        if (advice) {
            fetchTranslation(advice.slip.advice);
            setFlag(false);
        }
    }

    const handleReload = () => {
        window.location.reload();
    };

    return (
        <div className="flex flex-col gap-6 md:gap-3">
            {advice ? (
                <>
                    <h2 className="text-5xl md:text-7xl text-center pt-8 md:pt-0">
                        {translation?.responseData.translatedText ? translation.responseData.translatedText : advice.slip.advice}
                    </h2>
                    <div className="flex flex-col items-end md:mt-2 mt-6">
                        <p>Fact</p>
                    </div>
                    <div className="flex flex-col md:flex-row md:justify-center md:gap-4 gap-10 items-center mt-5 mb-10 md:mb-0">
                        {flag ?
                            <button
                                className="text-xl bg-teal-700 px-4 py-2 rounded text-white cursor-pointer transition-colors hover:bg-teal-900"
                                onClick={changeText}
                            >Traducir</button>
                            : ''}
                        <button
                            className="text-xl bg-teal-700 px-4 py-2 rounded text-white cursor-pointer transition-colors hover:bg-teal-900"
                            onClick={handleReload}
                        >Reload</button>
                    </div>
                </>
            )
                :
                <h2 className="text-5xl md:text-7xl text-center">Loading ...</h2>
            }
        </div>
    )
}
