import { useEffect, useState, useRef } from "react";

export default function DPSignature() {
    const [htmlContent, setHtmlContent] = useState<string | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchBrand = async () => {
            try {
                const response = await fetch("https://dellpinos.com/api/brand", {
                    headers: { Accept: "text/html" },
                });
                if (response.ok) {
                    setHtmlContent(await response.text());
                } else {
                    console.error("Error connecting to dellpinos");
                }
            } catch (error) {
                console.error("Error connecting to dellpinos", error);
            }
        };

        fetchBrand();
    }, []);

    // Aplicar el estilo al contenedor específico una vez que el HTML se inyecta
    useEffect(() => {
        if (htmlContent && containerRef.current) {
            const logoContainer = containerRef.current.querySelector(".dp-brand-logo__contenedor") as HTMLElement;
            if (logoContainer) {
                logoContainer.style.setProperty("--dp-brand-factor", ".11");
            }
        }
    }, [htmlContent]);

    if (htmlContent) {
        return (
            <div
                id="dellpinos-brand-signature"
                ref={containerRef}
                dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
        );
    }

    // Fallback mientras carga o si la petición falla
    return (
        <div id="dellpinos-brand-signature">
            <div className="dp-local-brand-contenedor">
                <p>Engineered by</p>
                <a className="dp-local-brand-enlace" href="https://dellpinos.com" target="_blank" rel="noopener noreferrer">
                    <h2 className="dp-local-brand-enlace__texto">DellPinos</h2>
                </a>
            </div>
        </div>
    );
}