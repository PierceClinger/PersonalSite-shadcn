import { useState } from 'react'
import { Card, CardTitle, CardContent, CardDescription, CardFooter, CardHeader } from './ui/card'
import './Description.css'

function Description() {
  return (
    <>
        <div className="description-wrapper">
            <Card className="w-full">
                <CardHeader>
                    <CardTitle>About Me</CardTitle>
                    <CardDescription>
                        Software Engineer at Blue Cross Blue Shield South Carolina
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                    <p className="text-sm">
                        I am passionate about building robust, secure APIs and applications. From an empty project directory to a fully-functional deployed application, I am experienced with the full development lifecycle. I have played essential roles in building large, data-heavy applications that serve important business needs.
                    </p>
                    <p className="text-sm">
                        Since 2025 I've also served as an ELTP Distributed Systems Teacher, teaching Node.js, TypeScript, Vue, and Vuetify, and consulting on project and course curriculum.
                    </p>
                    <p className="text-sm">
                        I hold a Bachelor of Computer Science from the University of South Carolina. Outside of work, I build self-hosted infrastructure for fun, from a full application platform with its own auth layer to a locally-hosted LLM server with RAG search.
                    </p>
                </CardContent>
            </Card>
        </div>
    </>
  )
}

export default Description