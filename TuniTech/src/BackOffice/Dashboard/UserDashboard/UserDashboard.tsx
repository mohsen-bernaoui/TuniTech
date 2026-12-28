'use client'

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { format, isWithinInterval } from "date-fns"
import { CalendarIcon, Archive, Eye, ChevronLeft, ChevronRight, X } from 'lucide-react'
import userService from "@/services/User/UserService"
import UserProfile from "@/FrontOffice/Profile/UserProfile"
import { DialogTrigger } from "@radix-ui/react-dialog"
import { Bars } from "../ReportDashboard/ReportDashboard"

export default function UserDashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [filteredUsers, setFilteredUsers] = useState([])
  const [roleFilter, setRoleFilter] = useState("all")
  const [archivedFilter, setArchivedFilter] = useState("all")
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [userToArchive, setUserToArchive] = useState(null)
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false)
  const usersPerPage = 5

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        const data = await userService.getAllUsers()
        const usersArray = Array.isArray(data) ? data : []
        setUsers(usersArray)
        setFilteredUsers(usersArray)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching users:", error)
        setLoading(false)
      }
    }
  
    fetchUsers()
  }, [])

  useEffect(() => {
    let result = users;
    if (roleFilter !== "all") {
      result = result.filter(user => user.role === roleFilter);
    }
    if (archivedFilter !== "all") {
      result = result.filter(user => 
        archivedFilter === "archived" ? user.archived : !user.archived
      );
    }
    if (startDate && endDate) {
      result = result.filter(user => {
        const userDate = new Date(user.createdAt);
        return isWithinInterval(userDate, { start: startDate, end: endDate });
      });
    }
    setFilteredUsers(result);
  }, [users, roleFilter, archivedFilter, startDate, endDate]);
  

  const toggleArchive = (userId) => {
    const userToToggle = users.find(user => user._id === userId);
    setUserToArchive(userToToggle);
    setIsArchiveDialogOpen(true);
  };

  const confirmArchiveToggle = async () => {
    try {
      if (!userToArchive || !userToArchive._id) return;
  
      if (userToArchive.archived) {
        await userService.unarchiveUser(userToArchive._id);
      } else {
        await userService.archiveUser(userToArchive._id);
      }
      
      const updatedUsers = users.map(user => 
        user._id === userToArchive._id 
          ? { ...user, archived: !user.archived } 
          : user
      );
      
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
      setIsArchiveDialogOpen(false);
    } catch (error) {
      console.error("Error toggling archive status:", error);
    }
  };
  

  const clearDateRange = () => {
    setStartDate(null)
    setEndDate(null)
  }

  const indexOfLastUser = currentPage * usersPerPage
  const indexOfFirstUser = indexOfLastUser - usersPerPage
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser)

  const genderData = [
    { name: "Male", value: users.filter((u) => u.gender === "Male").length },
    { name: "Female", value: users.filter((u) => u.gender === "Female").length },
  ]

  const roleData = [
    { name: "Candidates", value: users.filter((u) => u.role === "Candidate").length },
    { name: "Others", value: users.filter((u) => u.role !== "Candidate").length },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="col-span-full bg-[hsl(226_45%_16%)] text-white">
        <CardHeader>
          <CardTitle className="text-2xl">User Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">
            Discover patterns and trends in user behavior and demographics.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" /> : users.length}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
            ) : (
              users.filter((u) => !u.archived).length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Admins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
            ) : (
              users.filter((u) => u.role === "Admin").length
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Candidates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {loading ? (
              <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
            ) : (
              users.filter((u) => u.role === "Candidate").length
            )}
          </div>
        </CardContent>
      </Card>
      <div className="md:col-span-2">
        <Bars title="Gender" rows={genderData.map((g): [string, number] => [g.name, g.value])} />
      </div>
      <div className="md:col-span-2">
        <Bars title="Account type" rows={roleData.map((r): [string, number] => [r.name, r.value])} />
      </div>
      <Card className="col-span-full">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle>Recent Users</CardTitle>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-1"></div>
              <span className="text-sm">Not Archived</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
              <span className="text-sm">Archived</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 mb-6">
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[180px]" aria-label="Filter by role">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="Candidate">Candidates Only</SelectItem>
                <SelectItem value="User">Users Only</SelectItem>
              </SelectContent>
            </Select>
            <Select value={archivedFilter} onValueChange={setArchivedFilter}>
              <SelectTrigger className="w-[180px]" aria-label="Filter by archive">
                <SelectValue placeholder="Filter by archive" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
                <SelectItem value="not-archived">Not Archived</SelectItem>
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal sm:w-[300px]">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate && endDate ? `${format(startDate, "dd/MM/yyyy")} - ${format(endDate, "dd/MM/yyyy")}` : <span>Select date range</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <div className="flex">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                  />
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                  />
                </div>
              </PopoverContent>
            </Popover>
            {(startDate || endDate) && (
              <Button variant="ghost" onClick={clearDateRange} size="icon" aria-label="Clear date range" className="text-red-500 hover:text-red-700 hover:bg-red-100">
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="rounded-md border border-muted shadow-sm overflow-hidden">
            <Table className="max-sm:[&_tr>*:nth-child(2)]:hidden max-sm:[&_tr>*:nth-child(4)]:hidden max-sm:[&_tr>*:nth-child(5)]:hidden max-sm:[&_tr>*]:px-2">
              <TableHeader>
                <TableRow className="hover:bg-muted/50">
                  <TableHead className="text-center">Name</TableHead>
                  <TableHead className="text-center">Email</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-center">Role</TableHead>
                  <TableHead className="text-center">Created At</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading
                  ? Array(5).fill(0).map((_, index) => (
                      <TableRow key={index} className="hover:bg-muted/50">
                        <TableCell className="text-center"><div className="h-4 w-[250px] bg-muted rounded animate-pulse mx-auto"></div></TableCell>
                        <TableCell className="text-center"><div className="h-4 w-[250px] bg-muted rounded animate-pulse mx-auto"></div></TableCell>
                        <TableCell className="text-center"><div className="h-4 w-[100px] bg-muted rounded animate-pulse mx-auto"></div></TableCell>
                        <TableCell className="text-center"><div className="h-4 w-[100px] bg-muted rounded animate-pulse mx-auto"></div></TableCell>
                        <TableCell className="text-center"><div className="h-4 w-[150px] bg-muted rounded animate-pulse mx-auto"></div></TableCell>
                        <TableCell className="text-center"><div className="h-4 w-[100px] bg-muted rounded animate-pulse mx-auto"></div></TableCell>
                      </TableRow>
                    ))
                  : currentUsers.map((user) => (
                      <TableRow key={user._id} className="hover:bg-muted/50">
                        <TableCell className="text-center font-medium">{user.firstName} {user.lastName}</TableCell>
                        <TableCell className="text-center">{user.email}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            user.archived ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {user.archived ? 'Inactive' : 'Active'}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'Candidate' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {user.role}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">{format(new Date(user.createdAt), "dd/MM/yyyy")}</TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`${user.archived ? "Restore" : "Archive"} ${user.firstName}`}
                            onClick={() => toggleArchive(user._id)}
                          >
                            <Archive className={user.archived ? "text-red-500" : "text-green-500"} />
                          </Button>
                          
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="icon" aria-label={`View ${user.firstName}`}>
                                <Eye className="text-blue-500" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>User Details</DialogTitle>
                              </DialogHeader>
                              <div className="w-full">
                                <UserProfile userId={user._id} />
                              </div>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between space-x-2 py-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {Math.ceil(filteredUsers.length / usersPerPage)}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filteredUsers.length / usersPerPage)))}
              disabled={currentPage === Math.ceil(filteredUsers.length / usersPerPage)}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
        <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{userToArchive?.archived ? 'Unarchive' : 'Archive'} User</DialogTitle>
              <DialogDescription>
                Are you sure you want to {userToArchive?.archived ? 'unarchive' : 'archive'} {userToArchive?.firstName} {userToArchive?.lastName}?
                {!userToArchive?.archived && " This will also set their status to Inactive."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsArchiveDialogOpen(false)}>Cancel</Button>
              <Button onClick={confirmArchiveToggle}>{userToArchive?.archived ? 'Unarchive' : 'Archive'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Card>
    </div>
  )
}