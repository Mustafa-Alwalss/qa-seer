import {Button, Container} from "react-bootstrap";
import {useTranslation} from "react-i18next";

interface RedirectConfirmProps {
    originalUrl: string;
    onBack: () => void;
}

function RedirectConfirm({ originalUrl, onBack }: RedirectConfirmProps) {
    const {t} = useTranslation();

    return (
        <Container>
            {/* Always LTR: the URL and buttons keep their layout in every language. */}
            <div dir="ltr" className={"border border-5 border-dark rounded d-flex flex-column bg-white"}>
                <div className={"text-danger text-bg-dark"} style={{fontSize:"35px"}} >{t("redirect.message")}</div>
                <div className={"flex-grow-1 p-3 font-monospace text-break"} style={{maxHeight: "40vh", overflowY: "auto", fontSize:"35px",overflowWrap: "anywhere"}}>
                    {originalUrl}
                </div>
                <div className={"d-flex flex-column flex-md-row gap-2 p-2 justify-content-center"}>
                    <Button variant={"outline-dark"} className={"rounded-0"} onClick={onBack}>
                        {t("redirect.back")}
                    </Button>
                    <Button variant={"warning"} className={"sendBtn rounded-0 "}
                            onClick={() => { window.location.href = originalUrl; }}>
                        {t("redirect.confirm")}
                    </Button>
                </div>
            </div>
        </Container>
    );
}

export default RedirectConfirm;
