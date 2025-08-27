import {
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React from "react";

const IntroCard = ({ data }) => {
  return (
    <>
      {data.map((item, index) => (
        <CardAction
          key={index}
          className="backdrop-blur-sm bg-card/80 border-primary/20 cursor-target"
        >
          <CardHeader>
            <CardTitle className="text-primary">
              {item.icon} {item.title}
            </CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{item.content}</p>
          </CardContent>
        </CardAction>
      ))}
    </>
  );
};

export default IntroCard;
