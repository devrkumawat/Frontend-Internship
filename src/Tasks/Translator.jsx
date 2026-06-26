import React from 'react'
import { useState } from 'react'
function Translator() {
    const [text, setText] = useState("");
    const [language, setLanguage] = useState("hi");
    const [result, setResult] = useState("");

    const translateText = async () => {
        try {
            const response = await fetch(
                "https://google-translate113.p.rapidapi.com/api/v1/translator/json",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "x-rapidapi-key":
                            "61e80acc4emsh171e6c6bae95e5ap1f9c77jsn727380fdcc1d",
                        "x-rapidapi-host":
                            "google-translate113.p.rapidapi.com",
                    },
                    body: JSON.stringify({
                        from: "auto",
                        to: language,
                        json: {
                            text: text,
                        },
                    }),
                }
            );

            const data = await response.json();

            console.log(data);

            setResult(
                data?.trans?.text ||
                data?.json?.text ||
                "Translation not found"
            );
        } catch (error) {
            console.log(error);
            setResult("Something went wrong");
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 p-5">
            <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl">
                <h1 className="text-3xl font-bold text-center mb-5">
                    🌍 Translator App
                </h1>

                <textarea
                    placeholder="Enter text..."
                    className="w-full border p-3 rounded-lg h-32"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <select
                    className="w-full border p-3 rounded-lg mt-3"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    <option value="hi">Hindi</option>
                    <option value="gu">Gujarati</option>
                    <option value="en">English</option>
                    <option value="fr">French</option>
                    <option value="es">Spanish</option>
                    <option value="de">German</option>
                    <option value="it">Italian</option>
                    <option value="pt">Portuguese</option>
                    <option value="ru">Russian</option>
                    <option value="ja">Japanese</option>
                    <option value="ko">Korean</option>
                    <option value="zh-CN">Chinese (Simplified)</option>
                    <option value="ar">Arabic</option>
                    <option value="tr">Turkish</option>
                    <option value="nl">Dutch</option>
                    <option value="pl">Polish</option>
                    <option value="th">Thai</option>
                    <option value="vi">Vietnamese</option>
                    <option value="id">Indonesian</option>
                    <option value="uk">Ukrainian</option>
                </select>

                <button
                    onClick={translateText}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg mt-3"
                >
                    Translate
                </button>

                {result && (
                    <div className="mt-5 p-4 bg-gray-100 rounded-lg">
                        <h2 className="font-semibold mb-2">Translated Text</h2>
                        <p>{result}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Translator