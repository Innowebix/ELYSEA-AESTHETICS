// Booking information only. Medical guidance lives in treatment-content.ts.
interface Consultation {
    heading: string;
    introduction: string;
    question: string;
    answer: string;
}

export const CONSULTATIONS: Readonly<Partial<Record<string, Consultation>>> = {
    "skin-concern:acne-acne-scar-treatment": {
        heading: "Acne, marks or scars?",
        introduction: "New breakouts, flat marks and changes in texture can all be part of an acne enquiry. Tell the clinic which change bothers you most and when you first noticed it.",
        question: "Can I discuss active acne and older scars together?",
        answer: "Mention both when booking. Ask how the doctor would prioritise them, which visits would cover each concern and whether the estimate includes follow-up.",
    },
    "skin-concern:anti-ageing-wrinkle-reduction": {
        heading: "Which lines concern you?",
        introduction: "For a wrinkle consultation, describe the area and whether you notice lines at rest, when smiling or in both situations. Explain what you would like to preserve about your expressions.",
        question: "How do I compare wrinkle treatment quotes?",
        answer: "Ask which areas each quote covers, what a single visit includes and how the cost changes if you decide to address only one area.",
    },
    "skin-concern:melasma-pigmentation-treatment": {
        heading: "Describe the patches you see.",
        introduction: "You can book a pigmentation consultation without knowing whether the patches are melasma. Note where they first appeared and whether the colour or shape has changed over time.",
        question: "What can I bring to a pigmentation appointment?",
        answer: "Earlier photos in similar lighting and a list of products you have used can help you explain the changes. Ask how the doctor will assess the patches and compare progress.",
    },
    "skin-concern:skin-rejuvenation": {
        heading: "What would you like to change?",
        introduction: "Skin rejuvenation is a broad request. Narrow it down to a priority such as uneven tone, rough texture or fine lines so the clinician can discuss options around your own goal.",
        question: "How can I compare a facial with other options?",
        answer: "Ask which part of your concern each option addresses, what it cannot change and how the time, cost and aftercare would differ.",
    },
    "cosmetic-procedures:microdermabrasion": {
        heading: "Discuss skin texture.",
        introduction: "If you are considering microdermabrasion, describe the area of uneven texture and any previous experience with exfoliation. Mention any upcoming event when asking about timing.",
        question: "Is microdermabrasion included in a facial quote?",
        answer: "Check the itemised steps with the clinic. Ask whether exfoliation is a separate booking, who performs it and what follow-up is included.",
    },
    "cosmetic-procedures:chemical-peels": {
        heading: "Planning a peel consultation.",
        introduction: "For a chemical peel enquiry, identify the area and your main concern, such as marks or texture. Bring the names of products you use and details of any previous peels.",
        question: "What should I ask about a proposed peel?",
        answer: "Ask for its name and strength, why it was suggested for your skin, what visible changes to expect afterwards and whom to contact with concerns.",
    },
    "cosmetic-procedures:mesotherapy": {
        heading: "Skin or scalp?",
        introduction: "This listing is for skin mesotherapy. Tell the clinic which area you want assessed and what change you hope to see. For thinning hair, choose the separate hair mesotherapy enquiry.",
        question: "How can I compare mesotherapy quotes?",
        answer: "Ask what product is proposed, how much the quote covers, who will administer it and whether follow-up visits carry a separate charge.",
    },
    "cosmetic-procedures:microneedling": {
        heading: "Discuss texture and scarring.",
        introduction: "This is the skin microneedling enquiry. Describe whether you want to discuss a small group of scars, a larger area of uneven texture or both. The hair directory has a separate scalp listing.",
        question: "What does a microneedling session price cover?",
        answer: "Check whether the price covers one area or the whole face, which supplies are included and whether any proposed additional products are optional.",
    },
    "cosmetic-procedures:prp-gfc-therapy": {
        heading: "Comparing PRP and GFC for skin.",
        introduction: "Use this enquiry for facial or other skin concerns. Tell the clinic which area you want to discuss and whether you are comparing platelet-rich plasma (PRP) and growth factor concentrate (GFC).",
        question: "Are PRP and GFC quoted together?",
        answer: "Request a separate explanation and price for each option. Ask what preparation, materials and follow-up are included before comparing the totals.",
    },
    "cosmetic-procedures:rf-skin-tightening": {
        heading: "An area-specific consultation.",
        introduction: "For radiofrequency (RF) skin tightening, name the exact area you want assessed, such as the jawline or neck. Describe the change you have noticed in your own words.",
        question: "How is the area counted in an RF quote?",
        answer: "Ask the clinic to define the boundaries of each area and whether adjacent areas are charged separately. Check how the plan would be reviewed.",
    },
    "cosmetic-procedures:led-light-therapy": {
        heading: "LED for skin concerns.",
        introduction: "This page covers LED light therapy enquiries for skin. Describe your main skin concern and whether you are asking about LED alone or as part of a facial appointment.",
        question: "How can I check whether LED is an add-on?",
        answer: "Request the steps and duration of the proposed appointment, then ask for the difference in price with and without LED.",
    },
    "medical-facials:hydra-facial": {
        heading: "What is in the facial?",
        introduction: "For a Hydra Facial enquiry, tell the clinic about your skin priorities and any previous reactions to facial products. Ask for the steps included in the appointment you are considering.",
        question: "How do I compare two Hydra Facial packages?",
        answer: "Compare the appointment length, products, optional add-ons and total charge. Ask which steps can be left out if the clinician advises against them.",
    },
    "medical-facials:oxy-facial": {
        heading: "Planning an Oxy Facial.",
        introduction: "If you are comparing an Oxy Facial with another facial, describe how your skin felt after previous appointments and what you hope will be different this time.",
        question: "What does the Oxy Facial name cover?",
        answer: "Ask which products and equipment the clinic uses, what each step is for and whether any parts of the quoted appointment are optional.",
    },
    "medical-facials:carbon-laser-facial": {
        heading: "Clarify the carbon facial booking.",
        introduction: "You may have seen both carbon laser facial and carbon laser peel in our directory. Ask which listing matches your enquiry before reserving a time.",
        question: "Should I book both carbon services?",
        answer: "Send one enquiry mentioning both names. Ask the clinic to compare the steps, areas covered and prices before you select an appointment.",
    },
    "medical-facials:vampire-prp-facial": {
        heading: "Understanding a PRP facial quote.",
        introduction: "A vampire facial is listed here as a PRP facial. When booking, ask what the clinic includes under that name and how it differs from a separate skin PRP enquiry.",
        question: "What should I check before agreeing to a PRP facial?",
        answer: "Ask who handles each step, what the preparation involves, whether any other procedure is proposed and which charges are included in the estimate.",
    },
    "medical-facials:korean-glass-skin-facial": {
        heading: "Define the finish you want.",
        introduction: "Glass skin can mean different things to different people. Tell the clinic whether your priority is a luminous finish, smoother-looking texture or an appointment before an event.",
        question: "Can I ask for a product list first?",
        answer: "Ask for the proposed steps and products, explain any sensitivities and check whether the timing makes sense for your event.",
    },
    "hair:hair-fall-diagnosis": {
        heading: "Start with a timeline.",
        introduction: "For a hair fall assessment, note when shedding began, whether the change has been gradual or sudden and where you notice it most. An assessment enquiry does not commit you to a procedure.",
        question: "What should I bring for a hair fall assessment?",
        answer: "If available, bring older photographs of your hairline or parting, previous reports and a list of products or medicines. Ask whether any additional evaluation is billed separately.",
    },
    "hair:hair-loss-treatment": {
        heading: "Compare a hair loss plan.",
        introduction: "If you have already discussed thinning with a clinician, bring the earlier plan and note what you tried, for how long and what you observed. If you are starting from scratch, ask about an assessment first.",
        question: "How do I estimate the cost beyond the first visit?",
        answer: "Ask for the proposed visits, any separate product costs and the first review date. Check what would prompt a change to the plan before committing to a package.",
    },
    "hair:anti-dandruff-treatment": {
        heading: "Talk through scalp flaking.",
        introduction: "For a dandruff consultation, describe where flakes appear, how often the problem returns and any itching you want to discuss. You can request a scalp assessment without naming a diagnosis.",
        question: "Which product details are useful at the visit?",
        answer: "Bring the names or label photos of shampoos and scalp products you have tried. Note how often you used each and what changed during that period.",
    },
    "hair:alopecia-management": {
        heading: "Discuss changes in coverage.",
        introduction: "For an alopecia enquiry, tell the clinic if you have an earlier diagnosis or are seeking a first assessment of patches or thinning. Explain which areas have changed and over what period.",
        question: "How can I prepare for an alopecia follow-up?",
        answer: "Bring previous notes and dated photos if you have them. Ask how the doctor will compare changes between visits and when to plan a review.",
    },
    "hair:hair-mesotherapy": {
        heading: "Mesotherapy for the scalp.",
        introduction: "Choose this enquiry to discuss scalp mesotherapy. If you have a quote from elsewhere, check which scalp areas and products it covers so you can compare like for like.",
        question: "What should a scalp mesotherapy estimate specify?",
        answer: "Ask about the proposed product, amount per appointment, number of visits, review fees and whether other treatments are priced separately.",
    },
    "hair:hair-microneedling": {
        heading: "Ask about scalp microneedling.",
        introduction: "This service is listed for hair and scalp enquiries. Identify the area you would like assessed and mention any other scalp treatments you are considering at the same time.",
        question: "How do I compare a standalone visit with a combined plan?",
        answer: "Ask which steps are proposed for the scalp, who performs them and what each would cost separately. Check how follow-up appointments would be scheduled.",
    },
    "hair:prp-and-gfc-therapy": {
        heading: "PRP or GFC for hair?",
        introduction: "If you are comparing platelet-rich plasma (PRP) and growth factor concentrate (GFC) for hair loss, begin with the area of thinning you want assessed and any previous hair loss evaluation.",
        question: "What should I compare besides the per-session price?",
        answer: "Request separate estimates for PRP and GFC covering the scalp area, preparation, proposed visits and review costs. Ask why either option might be considered for your concern.",
    },
    "hair:led-light-therapy": {
        heading: "LED for the scalp.",
        introduction: "Use this page for scalp LED enquiries. Let the clinic know if you are asking about a separate appointment or an optional part of a wider hair loss plan.",
        question: "How much time should I allow for scalp LED visits?",
        answer: "Ask about the duration of each proposed appointment, the number of journeys involved and whether a review can be scheduled on the same day.",
    },
    "laser:laser-hair-reduction": {
        heading: "Which areas are included?",
        introduction: "For laser hair reduction, list the areas you want to discuss. If you are comparing packages, ask the clinic to define the boundaries of each area before comparing prices.",
        question: "Does the quote cover every area I requested?",
        answer: "Ask for a written breakdown by area and visit. Check whether the assessment, any proposed test appointment and subsequent reviews are included.",
    },
    "laser:beard-shaping": {
        heading: "Plan the beard outline.",
        introduction: "For a beard shaping enquiry, describe the cheek or neckline you have in mind and which areas you want to keep untouched. A reference photo can help explain your preference at the visit.",
        question: "How can I confirm the outline before deciding?",
        answer: "Ask whether the proposed line can be marked and reviewed together, how each side is assessed and whether the neck is quoted separately.",
    },
    "laser:tattoo-removal": {
        heading: "Describe the tattoo.",
        introduction: "When enquiring about laser tattoo removal, mention the location, approximate dimensions, colours and any previous removal attempts. Explain if your aim is fading for a cover-up or removal.",
        question: "Can the clinic estimate the total from the size alone?",
        answer: "Ask what needs to be examined in person, how the quote accounts for different colours and when the estimated number of visits would be reviewed.",
    },
    "laser:carbon-laser-peel": {
        heading: "A carbon peel enquiry.",
        introduction: "If you are considering a carbon laser peel, name the area and what you would like to discuss. Mention whether you have also looked at the carbon laser facial in the facial directory.",
        question: "How do I avoid booking the wrong carbon appointment?",
        answer: "Ask the clinic whether the two names describe the same booking and what the proposed laser visit includes. Confirm the appointment duration and price before travelling.",
    },
    "laser:laser-skin-toning": {
        heading: "Discuss uneven tone.",
        introduction: "For a laser toning enquiry, describe whether you want to discuss a particular patch or a broader area of uneven colour. Mention any previous pigmentation assessment when booking.",
        question: "What should I ask about the toning plan?",
        answer: "Ask how the area will be assessed, why laser toning is being considered, what alternatives are available and how changes in colour would be monitored.",
    },
    "minor-procedures:ear-lobe-repair": {
        heading: "One earlobe or both?",
        introduction: "For earlobe repair, describe whether the piercing has stretched or split, which ear is affected and whether you have had a previous repair.",
        question: "What should I include in the appointment request?",
        answer: "Specify one ear or both and ask whether an examination and repair would be separate appointments. Check if the estimate covers follow-up and a discussion of future piercing.",
    },
    "minor-procedures:nail-avulsion": {
        heading: "Arrange a nail assessment.",
        introduction: "For a nail avulsion enquiry, tell the clinic which finger or toe is involved and whether the same nail has been treated before. Ask for an assessment before arranging procedure time.",
        question: "How should I plan work and travel around the visit?",
        answer: "Describe your usual footwear or hand use at work. Ask the clinician about any activity limits, dressing appointments and when the nail should be reviewed.",
    },
    "minor-procedures:wart-and-skin-tag-excision": {
        heading: "One spot or several?",
        introduction: "When asking about wart or skin tag removal, describe the location and approximate number of spots. You can request an examination even if you are unsure what to call them.",
        question: "Is the fee per spot or per appointment?",
        answer: "Ask how the clinic groups multiple areas, whether all spots can be assessed at the first visit and what additional charges might apply after examination.",
    },
    "minor-procedures:mole-removal": {
        heading: "Book a mole examination.",
        introduction: "If you want to discuss a mole, describe its location, when you first noticed it and any changes you want the clinician to examine. Ask what assessment is needed before discussing removal.",
        question: "What should I check in a mole removal estimate?",
        answer: "Ask whether the examination, any recommended laboratory work, the procedure and follow-up are included or billed separately.",
    },
    "minor-procedures:milia-extraction": {
        heading: "Discuss small bumps.",
        introduction: "If you are enquiring about milia extraction, tell the clinic where the bumps appear and approximately how many you want examined. The first question to discuss is whether they are milia.",
        question: "How is an extraction visit priced?",
        answer: "Ask whether the fee depends on the number of bumps or the area, and whether assessment and extraction would require separate visits.",
    },
};
