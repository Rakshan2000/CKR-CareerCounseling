import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../components/ui/table";
import { Users, CheckCircle2, XCircle } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { callCandidateDetails } from "@/services";
import { useEffect, useState } from "react";
import type { PieLabelRenderProps } from "recharts";


export function Admin() {

    interface Candidate {
        _id: string;
        FirstName: string;
        LastName: string;
        Email: string;
        Phone: string;
        DateofBirth: string;
        Grade: string;
        College: string;
        FieldOfInterest: string;
        CareerGoal: string;
        Notes: string;
        Terms: string;
        PaymentID: string;
        createdAt: string;
        updatedAt: string;
    }

    const [candidates, setCandidates] = useState<Candidate[]>([]);
    useEffect(() => {
        const fetchCandidateDetails = async () => {
            try {
                const response = await callCandidateDetails();
                //console.log("Candidate Details:", response);
                //const data = response.totalCandidates; 
                setCandidates(response.totalCandidates);
            } catch (error) {
                console.error("Error fetching candidate details:", error);
            }
        };

        fetchCandidateDetails();
    }, []);

    const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#06b6d4"];

    // Calculate grade distribution for pie chart
    const gradeDistribution = candidates.reduce((acc, student) => {
        const grade = student.Grade;
        const existing = acc.find((item: any) => item.name === grade);
        if (existing) {
            existing.value += 1;
        } else {
            acc.push({ name: grade, value: 1 });
        }
        return acc;
    }, [] as { name: string; value: number }[]);

    const totalStudents = candidates.length;
    const paidStudents = candidates.filter((s) => s.PaymentID).length;
    const pendingPayments = totalStudents - paidStudents;

    return (
        <div className="min-h-screen bg-gray-50 py-6 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="mb-6">
                    <h1 className="mb-2">Admin Dashboard</h1>
                    <p className="text-gray-600">Manage student registrations and counseling sessions</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Card className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Users className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Total Students</p>
                                <p className="text-2xl">{totalStudents}</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <CheckCircle2 className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Payments Completed</p>
                                <p className="text-2xl">{paidStudents}</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <XCircle className="w-6 h-6 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Pending Payments</p>
                                <p className="text-2xl">{pendingPayments}</p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Pie Chart */}
                <Card className="p-6 mb-6">
                    <h2 className="mb-4">Grade Distribution</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={gradeDistribution}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }: PieLabelRenderProps) =>
                                        `${name ?? "Unknown"}: ${(Number(percent ?? 0) * 100).toFixed(0)}%`
                                    }
                                    outerRadius={100}
                                    fill="#11101cff"
                                    dataKey="value"
                                >
                                    {gradeDistribution.map((_, index: number) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Students Table */}
                <Card className="p-6">
                    <h2 className="mb-4">Student Registrations</h2>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Phone Number</TableHead>
                                    <TableHead>Grade</TableHead>
                                    <TableHead>Career Goal</TableHead>
                                    <TableHead>Payment Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {candidates.map((student) => (
                                    <TableRow key={student._id}>
                                        <TableCell>{student.FirstName + " " + student.LastName}</TableCell>
                                        <TableCell>{student.Phone}</TableCell>
                                        <TableCell>{student.Grade}</TableCell>
                                        <TableCell>{student.CareerGoal}</TableCell>
                                        <TableCell>
                                            {student.PaymentID ? (
                                                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                                    Completed
                                                </Badge>
                                            ) : (
                                                <Badge variant="outline" className="text-orange-600 border-orange-300">
                                                    <XCircle className="w-3 h-3 mr-1" />
                                                    Pending
                                                </Badge>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </Card>
            </div>
        </div>
    );
}
