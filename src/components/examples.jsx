import TabButton from "./tabButton.jsx";
import { EXAMPLES } from "../data.js";
import { useState } from "react";
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";

export default function Examples() {
    const [selectedTab, setSelectedTab] = useState(null);

    function clickHandler(selectedButton) {
        console.log("Clicked tab:", selectedButton);
        setSelectedTab(selectedButton);
    }

    return (
        <Section id="examples" title="Examples">
            <Tabs buttons={
                <>
                    <TabButton
                        isSelected={selectedTab === "components"}
                        onClick={() => clickHandler("components")}>
                        Components
                    </TabButton>
                    <TabButton isSelected={selectedTab === "jsx"} onClick={() => clickHandler("jsx")}>
                        Jsx
                    </TabButton>
                    <TabButton isSelected={selectedTab === "props"} onClick={() => clickHandler("props")}>
                        Props
                    </TabButton>
                    <TabButton isSelected={selectedTab === "state"} onClick={() => clickHandler("state")}>
                        State
                    </TabButton>
                </>

            }>


                {!selectedTab ? <p>Please select tab</p> : null}

                {selectedTab ? (
                    <div id="tab-content">

                        <h3>{EXAMPLES[selectedTab].title}</h3>
                        <p>{EXAMPLES[selectedTab].description}</p>
                        <pre><code>{EXAMPLES[selectedTab].code}</code></pre>
                    </div>

                ) : null}            </Tabs>



        </Section>
    )
}