import { useEffect, useState } from "react"
import useCatFact from "../components/hooks/useCatFact";

export default function CatsPage() {

    const { catFact, fetchCatFact } = useCatFact();
    const [flag, setFlag] = useState(true);

    useEffect(() => {
        fetchCatFact()
    }, []);

    const changeText = () => {
        if (catFact) {
            fetchCatFact('esp-es')
            setFlag(false);
        }
    }

    const handleReload = () => {
        window.location.reload();
    };

    return (
        <div className="flex flex-col gap-6 md:gap-3">
            {catFact ? (
                <>
                    <h2 className="text-3xl md:text-5xl text-center pt-8 md:pt-0">
                        {catFact.data}
                    </h2>
                    <div className="flex flex-col items-end md:mt-2 mt-6">
                        <p>Cat Fact</p>
                    </div>
                    <div className="flex flex-col md:flex-row md:justify-center md:gap-4 gap-10 items-center mt-5 mb-8 md:mb-0">
                        {flag ?
                            <button
                                className="text-xl bg-teal-700 px-4 py-2 rounded text-white cursor-pointer transition-colors hover:bg-teal-900"
                                onClick={changeText}
                            >Dato en Español</button>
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