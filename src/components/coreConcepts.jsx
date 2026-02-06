import CoreConcept from "./prop.jsx";
import Section from "./Section.jsx";
import { CORE_CONCEPTS } from "../data.js";

export default function CoreConcepts() {
    return (
    <Section title="Core Concepts" id="core-concepts" className='provera'>
        <ul>
            {CORE_CONCEPTS.map((concept) => (
                <CoreConcept key={concept.title} {...concept} />
            ))}
        </ul>
    </Section>
    )
} 