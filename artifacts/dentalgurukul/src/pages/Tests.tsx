import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, FileText, BrainCircuit, Activity, ChevronRight, Play } from "lucide-react";

export default function Tests() {
  const [history] = useState([
    { id: 1, type: "Subject Wise", name: "Dental Anatomy", score: 85, date: "2023-10-25", time: "45m" },
    { id: 2, type: "Topic Wise", name: "Dental Caries", score: 92, date: "2023-10-24", time: "15m" },
    { id: 3, type: "Mock Test", name: "NEET MDS Grand Mock 1", score: 78, date: "2023-10-20", time: "3h 00m" },
  ]);

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Practice Tests</h1>
        <p className="text-muted-foreground mt-1">Test your knowledge with simulated exams.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="hover:border-primary/50 transition-colors cursor-pointer group bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-xl shrink-0 mt-1">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1 group-hover:text-blue-700 transition-colors">Subject-Wise Tests</h3>
              <p className="text-sm text-muted-foreground mb-4">Focus on a specific subject. 50 MCQs per test.</p>
              <Button variant="outline" className="w-full justify-between group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-200">
                Start Test <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors cursor-pointer group bg-gradient-to-br from-violet-50 to-white">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="bg-violet-100 p-3 rounded-xl shrink-0 mt-1">
              <BrainCircuit className="w-6 h-6 text-violet-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1 group-hover:text-violet-700 transition-colors">Mixed Bag Revision</h3>
              <p className="text-sm text-muted-foreground mb-4">Random questions from all subjects you've studied.</p>
              <Button variant="outline" className="w-full justify-between group-hover:bg-violet-50 group-hover:text-violet-700 group-hover:border-violet-200">
                Start Test <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors cursor-pointer group bg-gradient-to-br from-amber-50 to-white md:col-span-2">
          <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="bg-amber-100 p-4 rounded-full shrink-0">
              <Clock className="w-8 h-8 text-amber-600" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                <h3 className="font-bold text-xl group-hover:text-amber-700 transition-colors">Timed Grand Mock</h3>
                <Badge className="bg-amber-500 hover:bg-amber-600 w-fit mx-auto md:mx-0">NEET MDS Pattern</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
                Simulate the real exam environment. 240 questions, 3 hours duration. Includes negative marking.
              </p>
            </div>
            <Button size="lg" className="w-full md:w-auto bg-amber-600 hover:bg-amber-700 text-white whitespace-nowrap">
              <Play className="w-4 h-4 mr-2" /> Start Mock Test
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" /> Recent Test History
        </h2>
        <Card>
          <div className="divide-y divide-border">
            {history.map((item) => (
              <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="text-xs">{item.type}</Badge>
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                  </div>
                  <h4 className="font-semibold text-foreground">{item.name}</h4>
                  <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" /> Duration: {item.time}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground mb-1">Score</div>
                    <div className={`font-bold text-xl ${
                      item.score >= 80 ? 'text-green-600' : item.score >= 60 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {item.score}%
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="hidden sm:flex">View Report</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
