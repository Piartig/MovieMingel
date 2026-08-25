import './ErrorText.css'

function Error(information) {
    return (
        <>
            <div className="content-error">
                <div className="group-error">
                    <div className="stack-error">
                        <div className="error-div"><p>{information.text}</p></div>
                    </div>
                </div>
            </div>
        </>
    )
} export default Error

