import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import backEndCommunicator from "../utils/backEndCommunicator.ts";
import {Col, Container, Row, Spinner} from "react-bootstrap";
import Logo from "./Logo.tsx";
import Footer from "./Footer.tsx";
import LanguageSwitcher from "./LanguageSwitcher.tsx";
import RedirectConfirm from "./RedirectConfirm.tsx";

function RedirectHandler() {
    const { shortCode } = useParams<{ shortCode: string }>();
    const navigate = useNavigate();
    const [targetUrl, setTargetUrl] = useState<string | null>(null);

    useEffect(() => {
        async function loadUrl() {
            if (!shortCode) {
                navigate("/", { replace: true });
                return;
            }

            try {
                const url = await backEndCommunicator.getUrl(shortCode);
                setTargetUrl(url.originalUrl);
            } catch (err) {
                const message = backEndCommunicator.extractErrorMessage(err);
                navigate("/", { replace: true, state: { error: message } });
            }
        }

        loadUrl();
    }, [shortCode, navigate]);

    if (!targetUrl) {
        return (
            <Container className="vh-100 d-flex flex-column align-items-center justify-content-center">
                <Spinner animation="border" variant="warning" />
            </Container>
        );
    }

    return (
        <Container className={"vh-100 d-flex flex-column "}>
            <LanguageSwitcher/>
            <Row className="mt-5 ">
                <Col className={"text-center"}>
                    <Logo/>
                </Col>
            </Row>
            <Row className={"pb-5 mb-5 flex-grow-1 align-items-center"}>
                <Col>
                    <RedirectConfirm
                        originalUrl={targetUrl}
                        onBack={() => navigate("/", { replace: true })}
                    />
                </Col>
            </Row>
            <Row>
                <Footer/>
            </Row>
        </Container>
    );
}

export default RedirectHandler;
