import { useState } from 'react'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "./ui/item"
import { Badge } from './ui/badge'
import './Projects.css'
import { PiggyBankIcon, CircleDollarSignIcon, MessageSquare, ChevronsUpDown, EarthIcon, NewspaperIcon, ShieldCheckIcon, BrainIcon, NetworkIcon } from 'lucide-react'
import { Collapsible } from '@radix-ui/react-collapsible'
import { Button } from './ui/button'
import { CollapsibleContent, CollapsibleTrigger } from './ui/collapsible'

function Projects() {
    const [isOpen, setIsOpen] = useState(false)

    const projects = [
        {
            icon: <ShieldCheckIcon />,
            name: "Self-Hosted App Platform",
            description: "Self-hosted application platform with a full user security layer, checking authentication and authorization against data stored in MongoDB. Includes an admin panel for viewing Docker container logs.",
            skills: ["Node.js", "MongoDB", "Docker"]
        },
        {
            icon: <BrainIcon />,
            name: "Local LLM Server",
            description: "Server hosting a local LLM via Ollama, used through the platform's AI console for single prompts, memory-aware chat, and a full RAG implementation backed by a Qdrant vector database.",
            skills: ["Ollama", "Qdrant", "RAG"]
        },
        {
            icon: <PiggyBankIcon />,
            name: "Budget App",
            description: "Finacial tracking application with in-depth reporting and data visualization.",
            skills: ["Vue", "Vuetify", "Node.js", "TypeScript", "MongoDB"]
        }
    ]

    const projectsCollapsed = [
        {
            icon: <EarthIcon />,
            name: "Evolution Simulator",
            description: "A simulation of evolutionary processes with genetic algorithms and environmental factors.",
            skills: ["Node.js", "JavaScript", "Canvas API", "HTML/CSS", "Chart.js"]
        },
        {
            icon: <NewspaperIcon />,
            name: "News Article Classifier",
            description: "Trained Lora adapter for classifying news articles into categories using a AGNews dataset.",
            skills: ["Python", "Transformers", "PyTorch", "Hugging Face"]
        },
                {
            icon: <CircleDollarSignIcon />,
            name: "Coin Trader",
            description: "Cryptocurreny paper trading simulator with real-time market data and portfolio management.",
            skills: ["Django", "JavaScript", "Python", "Coinbase API", "HTML/CSS"]
        },
        {
            icon: <MessageSquare />,
            name: "OpenAI Chatbot",
            description: "AI-powered chatbot using OpenAI's API with conversational memory and context awareness.",
            skills: ["Flask", "Python", "OpenAI API", "HTML/CSS" ]
        },
    ]

    function scrollToContent() {
        const content = document.getElementById('collapsible-content');
        if (content && !isOpen) {
            content.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <>
            <div className="projects-wrapper">
                <Collapsible open={isOpen} onOpenChange={setIsOpen}>
                    <CollapsibleTrigger className="float-right" asChild>
                        <Button variant="ghost" size="icon" className="size-8" onClick={scrollToContent}>
                            <ChevronsUpDown />
                            <span className="sr-only">Toggle details</span>
                        </Button>
                    </CollapsibleTrigger>
                    <h1 className='mb-4 scroll-m-20 text-xl tracking-tight text-balance'>
                        Projects
                    </h1>
                    {projects.map((project, index) => (
                        <Item className='mb-2' key={index} variant={'outline'}>
                            <ItemMedia variant="icon">
                                {project.icon}
                            </ItemMedia>
                            <ItemContent>
                                <ItemTitle>{project.name}</ItemTitle>
                                <ItemDescription>
                                    {project.description}
                                </ItemDescription>
                            </ItemContent>
                            <ItemActions>
                                <div className='flex flex-wrap'>
                                {project.skills.map((skill, skillIndex) => (
                                    <Badge key={skillIndex} className="mr-1 mb-1 sm:mb-0 bg-muted text-muted-foreground">
                                        {skill}
                                    </Badge>
                                ))}
                                </div>
                            </ItemActions>
                        </Item>
                    ))}
                    <div id='collapsible-content'>
                        <CollapsibleContent>
                            {projectsCollapsed.map((project, index) => (
                                <Item className='mb-2' key={index} variant={'outline'}>
                                    <ItemMedia variant="icon">
                                        {project.icon}
                                    </ItemMedia>
                                    <ItemContent>
                                        <ItemTitle>{project.name}</ItemTitle>
                                        <ItemDescription>
                                            {project.description}
                                        </ItemDescription>
                                    </ItemContent>
                                    <ItemActions>
                                        <div className='flex flex-wrap'>
                                        {project.skills.map((skill, skillIndex) => (
                                            <Badge key={skillIndex} className="mr-1 mb-1 sm:mb-0 bg-muted text-muted-foreground">
                                                {skill}
                                            </Badge>
                                        ))}
                                        </div>
                                    </ItemActions>
                                </Item>
                            ))}
                        </CollapsibleContent>
                    </div>
                </Collapsible>
            </div>
        </>
    ) 
}

export default Projects