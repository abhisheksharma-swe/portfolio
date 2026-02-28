"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, Lock, Inbox, AlertCircle } from "lucide-react"

interface RequestData {
  id: string;
  fullName: string;
  email: string;
  company: string | null;
  serviceType: string;
  budget: string;
  timeline: string;
  description: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false)
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState("")

  const [isLoading, setIsLoading] = React.useState(false)
  const [requests, setRequests] = React.useState<RequestData[]>([])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const response = await fetch('/api/admin', {
        headers: {
          Authorization: "Bearer " + password
        }
      })

      if (!response.ok) {
        throw new Error('Invalid credentials')
      }

      const data = await response.json()
      setRequests(data.data || [])
      setIsAuthenticated(true)
    } catch (err: any) {
      setError(err.message || 'Authentication failed')
    } finally {
      setIsLoading(false)
    }
  }

  const fetchRequests = async () => {
    try {
      const response = await fetch('/api/admin', {
        headers: {
          Authorization: "Bearer " + password
        }
      })
      if (response.ok) {
        const data = await response.json()
        setRequests(data.data || [])
      }
    } catch (err) {
      console.error(err)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
          <Card className="glass-card shadow-2xl">
            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 bg-indigo-500/20 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl">Admin Portal</CardTitle>
              <CardDescription>Enter secret key to access service requests.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                {error && (
                  <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" /> {error}
                  </div>
                )}
                <Input
                  type="password"
                  placeholder="Master Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 text-center text-lg tracking-widest"
                />
                <Button type="submit" variant="gradient" className="w-full h-12" disabled={isLoading}>
                  {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : "Authenticate"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-20 max-w-6xl min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Service Requests</h1>
          <p className="text-muted-foreground">Manage your incoming leads and inquiries.</p>
        </div>
        <Button onClick={fetchRequests} variant="outline" className="glass">
          Refresh Data
        </Button>
      </div>

      {requests.length === 0 ? (
        <div className="text-center py-20 glass-card rounded-2xl border border-white/10">
          <Inbox className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-medium mb-2">No Requests Yet</h3>
          <p className="text-muted-foreground text-sm">When clients submit the contact form, they will appear here.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {requests.map((req) => (
            <motion.div key={req.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass shadow-sm border-l-4 border-l-indigo-500 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-4 border-b border-white/10">
                    <div>
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        {req.fullName}
                        {req.company && <span className="text-sm font-normal text-muted-foreground">({req.company})</span>}
                      </h3>
                      <a href={"mailto:" + req.email} className="text-sm text-indigo-500 hover:underline">{req.email}</a>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="glass bg-background/50">{req.serviceType}</Badge>
                      <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 border-none">{req.budget}</Badge>
                      <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-none">{req.timeline}</Badge>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">
                      {req.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-muted-foreground">
                    <span>ID: {req.id}</span>
                    <span>Received: {new Date(req.createdAt).toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
