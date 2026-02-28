"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react"
import { useSearchParams } from "next/navigation"

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().optional(),
  serviceType: z.string().min(1, { message: "Please select a service type." }),
  budget: z.string().min(1, { message: "Please select a budget range." }),
  timeline: z.string().min(1, { message: "Please specify your timeline." }),
  description: z.string().min(10, { message: "Please provide a brief description (min 10 characters)." }),
})

export default function Contact() {
  const searchParams = useSearchParams()
  const defaultService = searchParams.get("service") || ""

  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitStatus, setSubmitStatus] = React.useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = React.useState("")

  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    company: "",
    serviceType: defaultService,
    budget: "",
    timeline: "",
    description: "",
  })

  // Add generic index signature to fix TS strict any
  const [errors, setErrors] = React.useState<Record<string, string | undefined>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    // clear error for this field
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: undefined }))
    }
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Manual Zod Validation
    try {
      formSchema.parse(formData)
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        const newErrors: Record<string, string> = {}
          ; (err as any).errors.forEach((errItem: z.ZodIssue) => {
            if (errItem.path[0]) newErrors[errItem.path[0].toString()] = errItem.message
          })
        setErrors(newErrors)
        setIsSubmitting(false)
        return
      }
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit request.")
      }

      setSubmitStatus("success")
      setFormData({
        fullName: "",
        email: "",
        company: "",
        serviceType: "",
        budget: "",
        timeline: "",
        description: "",
      })
    } catch (error: any) {
      setSubmitStatus("error")
      setErrorMessage(error.message || "An unexpected error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col items-center py-20 bg-accent/10 min-h-screen">
      <motion.section
        className="w-full max-w-3xl px-4 mt-8 mb-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Start a Project</h1>
        <p className="text-lg text-muted-foreground">Fill out the form below to request a service. I will get back to you within 24 hours.</p>
      </motion.section>

      <motion.div
        className="w-full max-w-3xl px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="glass-card border-none shadow-2xl bg-background/60">
          <CardHeader className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-b border-border/50 pb-8 pt-8 px-8">
            <CardTitle className="text-2xl">Project Details</CardTitle>
            <CardDescription>All fields are required unless marked optional.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-10">
            <AnimatePresence mode="wait">
              {submitStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
                  <p className="text-muted-foreground mb-8">Thank you for reaching out. A confirmation email has been sent to your inbox.</p>
                  <Button variant="outline" onClick={() => setSubmitStatus("idle")}>Submit Another Request</Button>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {submitStatus === "error" && (
                    <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <p className="text-sm font-medium">{errorMessage}</p>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name</label>
                      <Input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" className={errors.fullName ? "border-destructive focus-visible:ring-destructive" : ""} />
                      {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email Address</label>
                      <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""} />
                      {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Company Name (Optional)</label>
                      <Input name="company" value={formData.company} onChange={handleChange} placeholder="Acme Inc." />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Service Type</label>
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        className={"flex h-11 w-full rounded-md border border-input/50 bg-background/50 px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 transition-all glass hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 " + (errors.serviceType ? 'border-destructive focus-visible:ring-destructive' : '')}
                      >
                        <option value="" disabled>Select a service...</option>
                        <option value="Native Android App Development">Native Android App</option>
                        <option value="AI Integration in Mobile Apps">AI Integration</option>
                        <option value="Backend API Development">Backend REST API</option>
                        <option value="App Architecture Consulting">Architecture Consulting</option>
                        <option value="MVP Development for Startups">Full MVP Build</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.serviceType && <p className="text-xs text-destructive">{errors.serviceType}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Budget Range</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        className={"flex h-11 w-full rounded-md border border-input/50 bg-background/50 px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 transition-all glass hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 " + (errors.budget ? 'border-destructive focus-visible:ring-destructive' : '')}
                      >
                        <option value="" disabled>Select a budget...</option>
                        <option value="<$2k">Less than $2,000</option>
                        <option value="$2k-$5k">$2,000 - $5,000</option>
                        <option value="$5k-$10k">$5,000 - $10,000</option>
                        <option value=">$10k">More than $10,000</option>
                      </select>
                      {errors.budget && <p className="text-xs text-destructive">{errors.budget}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Project Timeline</label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className={"flex h-11 w-full rounded-md border border-input/50 bg-background/50 px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 transition-all glass hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 " + (errors.timeline ? 'border-destructive focus-visible:ring-destructive' : '')}
                      >
                        <option value="" disabled>Select a timeline...</option>
                        <option value="Asap">ASAP / Urgent</option>
                        <option value="1-3 Months">1 - 3 Months</option>
                        <option value="3-6 Months">3 - 6 Months</option>
                        <option value="Flexible">Flexible / TBD</option>
                      </select>
                      {errors.timeline && <p className="text-xs text-destructive">{errors.timeline}</p>}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-sm font-medium">Project Description</label>
                    <Textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Please describe your project, goals, and any specific requirements..."
                      className={"h-32 " + (errors.description ? 'border-destructive focus-visible:ring-destructive' : '')}
                    />
                    {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    variant="gradient"
                    className="w-full h-14 text-lg font-semibold mt-4 shadow-xl"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting Request...</>
                    ) : (
                      <><Send className="mr-2 h-5 w-5" /> Submit Service Request</>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </CardContent>
        </Card >
      </motion.div >
    </div >
  )
}
