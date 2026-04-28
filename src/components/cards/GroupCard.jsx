import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, CheckCircle2, XCircle, CreditCard } from "lucide-react";

export default function GroupCard({ group }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-base">{group.name}</h3>
            {group.eventName && (
              <p className="text-sm text-muted-foreground">{group.eventName}</p>
            )}
          </div>
          <Badge variant={group.isPaymentDone ? "default" : "destructive"}>
            {group.isPaymentDone ? "Paid" : "Unpaid"}
          </Badge>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {group.participantCount} members
          </span>
          <span className="flex items-center gap-1">
            {group.isPresent ? (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            ) : (
              <XCircle className="h-4 w-4 text-muted-foreground" />
            )}
            {group.isPresent ? "Present" : "Absent"}
          </span>
          <span className="flex items-center gap-1">
            <CreditCard className="h-4 w-4" />
            {group.isPaymentDone ? "Payment done" : "Pending payment"}
          </span>
        </div>

        <p className="text-xs text-muted-foreground">
          Registered on {new Date(group.createdAt).toLocaleDateString("en-IN")}
        </p>
      </CardContent>
    </Card>
  );
}
