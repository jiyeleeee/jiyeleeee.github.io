$(document).ready(() => {
    render_projects('featured');
})

// 프로젝트 하나 = { ... } 한 덩어리. 추가할 때는 이 덩어리를 복사해서 아래에 붙이면 돼.
// image: 카드 위 이미지 경로 (없으면 false)
// link:  GitHub 등 프로젝트 링크 (없으면 false)
// demo:  데모 링크 (없으면 false)
// categories: 'featured'를 넣으면 첫 화면에 보임. 나머지는 버튼 id와 맞춰야 함 ('ai', 'backend', 'data')
let projects_obj = [
    
    {
        image: false,
        link: 'https://github.com/jiyexxnx/Browser-interaction',
        title: 'AI Agent - Browser Interaction',
        demo: false,
        technologies: ['Python', 'browser-use', 'LangChain',"GPT-4o", "asyncio"],
        description: "I built an agent that creates event registration and feedback forms in Google Forms from a plain-language request. On top of browser-use, I wrote custom Controller actions that open the target form and check that the agent actually has access to it, plus functions that add each question, switch it to the right type (short answer, date, dropdown and so on) and fill in the answer options. Over repeated test runs the agent often got the form right, but it also created empty or duplicated questions and sometimes stopped adding options halfway, which I documented in our evaluation.",
        categories: ['aillm']
    },

    {
        image: false,
        link: 'https://github.com/jiyeleeee/master_thesis',
        title: 'Master Thesis - Transferability of Reasoning Traces',
        demo: false,
        technologies: ['Python', 'vLLM', 'Qwen3', 'Hugging Face Transformers', 'Hugging Face Datasets', 'PyTorch', 'BLEURT', 'pandas', 'NumPy', 'uv', 'SLURM'],        description: "I built an agent that creates event registration and feedback forms in Google Forms from a plain-language request. On top of browser-use, I wrote custom Controller actions that open the target form and check that the agent actually has access to it, plus functions that add each question, switch it to the right type (short answer, date, dropdown and so on) and fill in the answer options. Over repeated test runs the agent often got the form right, but it also created empty or duplicated questions and sometimes stopped adding options halfway, which I documented in our evaluation. ",
        description: "My master's thesis tests whether reasoning traces from a large model can be reused by smaller models of the same family at inference time, with no extra training. Using Qwen3 from 0.6B to 32B, I generated traces with the large models and injected them into the small ones, evaluating on math (AMC23), commonsense (CommonsenseQA) and truthfulness (TruthfulQA). On logic and commonsense tasks the 0.6B and 1.7B models matched or even beat the 32B baseline, often with over 90% fewer thinking tokens and less evaluation time. Even with the final answers removed from the traces, the small models still reached the right conclusions on their own. Safety was the catch: on BeaverTails, the 8B model's attack success rate rose from 27.84% to 43.80% after injection, which suggests outside reasoning can work against a model's own safety alignment.",
        categories: ['featured', 'aillm', 'research']
    },

    {
        image: false,
        link: '/assets/images/Seminarpaper_JiyeonLee.pdf',        
        title: 'Seminar Paper - LLM Translation of Korean Poetry',
        demo: false,
        technologies: ['Python', 'Mistral-7B-Instruct', 'LM Studio', 'Prompt Engineering', 'MQM', 'Human Evaluation'],
        description: "A seminar paper on whether an LLM can translate modern Korean poetry into English without losing its meaning and style. I ran Mistral-7B-Instruct locally through LM Studio with a Python script and translated 50 poems three ways: line by line (570 lines), stanza by stanza (118 stanzas) and as whole poems. Since automatic metrics like BLEU miss most of what matters in poetry, I annotated every output myself as a native Korean speaker using MQM error categories. Giving the model a whole stanza as context cut mistranslations from 943 to 625 and awkward phrasing from 113 to 43 compared to line-level translation, and it kept contrasting images and end rhymes that line-by-line translation lost.",
        categories: ['aillm', 'research']
    },

    {
        image: false,
        link: '/assets/images/KG_ppt.pdf',
        title: 'European Tourism Knowledge Graph',
        video: '/assets/images/KG_video.mp4',
        technologies: ['Python', 'Neo4j', 'Cypher', 'Neo4j Python Driver', 'pandas', 'SciPy', 'Eurostat SDMX (XML)', 'Streamlit', 'streamlit-agraph', 'Plotly'],
        description: "A knowledge graph of tourism flows between European countries, built from Eurostat open data on data.europa.eu covering 12 years. I collected and cleaned the data, modelled it in Neo4j as countries linked to destinations by yearly flows with trip duration, and wrote the Cypher analyses: reciprocal tourism blocs, one-sided routes, post-COVID recovery from 2019 to 2022, short versus long stay destinations, hub centrality and how the network changed over time. A Streamlit app lets non-technical users run predefined or custom queries and see the results as charts.",
        categories: ['data']
    },

    {
        image: '/assets/images/csm_mtp_AI_webcrawler_2_7c6f16fa50.jpg.webp',
        link: '/assets/images/Teamproject_Project_Report.pdf',
        title: 'Team Project - AI-powered Webcrawler for Business Information Extraction (in cooperation with Osapiens)',
        demo: false,
        technologies: ['Java', 'JavaScript', 'Python', 'JSOUP', 'Selenium', 'Web Crawling', 'Multithreading', 'NLP', 'Text Classification', 'Text Summarization', 'OpenAI API (GPT-3.5-Turbo)', 'Hugging Face'],        
        description: "A team project with osapiens for Germany's Supply Chain Due Diligence Act: crawl a company's website and work out what it actually does as a NACE industry code. The crawler reached the homepage 94% of the time and picked the most relevant subpages by keyword, GPT-3.5 summarised products and services, and a Hugging Face model returned NACE predictions per sentence. I designed the selection algorithm on top of that, which scores candidates using the hierarchy of NACE codes (sector, niche, sub-niche) together with how often and how confidently each was predicted, and picks up to three codes per company. The pipeline went from a 37% hit rate in the first version to 75% accuracy in the final one.",
        categories: ['featured', 'aillm', 'data']
    },


     {
        image: false,
        link: false,
        title: 'Finoptix AI',
        demo: false,
        technologies: ['LangGraph', 'PostgreSQL', 'Docker', 'Azure'],
        description: "FinOps agent for cloud cost management, built as my own startup and selected for the EXIST-Women programme.",
        categories: ['featured', 'aillm', 'backend']
    },
    

    {
        image: '/assets/images/Screenshot 2026-12-06 at 17.22.02.png',
        link: 'https://github.com/jiyeleeee/email_ogr',
        title: 'Applog',
        demo: false,
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Gemini API', 'Gmail API', 'Next.js', 'TypeScript'],
        description: "Job application tracker that reads my Gmail, sorts emails with rules and Gemini, and links them to each application on a Next.js dashboard. Checked against 287 hand-labelled emails.",
        categories: ['featured', 'aillm', 'backend']
    },


];

let render_projects = (slug) => {
    let projects_area = $('.projects-wrapper');

    $('.white-button').removeClass('white-button-hover');
    $(`#${slug}`).addClass('white-button-hover');

    let projects = [];
    if (slug == 'all') {
        projects = projects_obj.map(project_mapper);
    } else {
        projects = projects_obj.filter(project => project.categories.includes(slug)).map(project_mapper);
    }
    projects_area.hide().html(projects).fadeIn();
}

let project_mapper = project => {
    let title = project.link ? `<a href="${project.link}">${project.title}</a>` : project.title;
    return `
        <div class="wrapper">
            <div class="card radius shadowDepth1">

                ${project.image ?
                    `<div class="card__image border-tlr-radius">
                        <img src="${project.image}" alt="${project.title}" class="border-tlr-radius">
                    </div>`
                : ''}

                ${project.video ?
                    `<div class="card__image border-tlr-radius">
                        <video src="${project.video}" controls muted preload="metadata" style="width: 100%; display: block;" class="border-tlr-radius"></video>
                    </div>`
                : ''}

                <div class="card__content card__padding">
                    <article class="card__article">
                        <h2>${title}</h2>
                        <p class="paragraph-text-normal">${project.description} ${project.demo ? `<a href="${project.demo}">Demo</a>` : ''}</p>
                    </article>

                    <div class="card__meta">
                        ${project.technologies.map(tech =>
                            `<span class="project-technology paragraph-text-normal">${tech}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
        </div>
    `
}

let selected = (slug) => {
    render_projects(slug);
}