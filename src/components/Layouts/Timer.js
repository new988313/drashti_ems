import React from "react";
import { CountdownCircleTimer } from "react-countdown-circle-timer";
import Grid from '@material-ui/core/Grid';

const minuteSeconds = 60;
const hourSeconds = 3600;
const daySeconds = 86400;

const timerProps = {
    isPlaying: true,
    size: 120,
    strokeWidth: 6
};

const renderTime = (dimension, time) => {
    return (
        <div className="time-wrapper">
            <div className="time">{time}</div>
            <div>{dimension}</div>
        </div>
    );
};

const getTimeSeconds = (time) => (`0${(minuteSeconds - time) % minuteSeconds}`).slice(-2);
const getTimeMinutes = (time) => (`0${((time % hourSeconds) / minuteSeconds)}`).slice(-2);
const getTimeHours = (time) => (`0${((time % daySeconds) / hourSeconds)}`).slice(-2);
const getTimeDays = (time) => (`0${(time / daySeconds)}`).slice(-2);

export default function Timer() {
    const startTime = Math.floor(Date.now() / 1000); // use UNIX timestamp in seconds
    const endTime = startTime + 243248; // use UNIX timestamp in seconds

    const remainingTime = endTime - startTime;
    const days = Math.ceil(remainingTime / daySeconds);
    const daysDuration = days * daySeconds;

    return (
        <div>
            <Grid container spacing={2}>
                <Grid item xs sm></Grid>
                <Grid item xs={12} sm={2}>
                    <CountdownCircleTimer
                        {...timerProps}
                        colors={[["#D14081"]]}
                        duration={daySeconds}
                        initialRemainingTime={remainingTime % daySeconds}
                        onComplete={(totalElapsedTime) => [
                            remainingTime - totalElapsedTime > hourSeconds
                        ]}
                    >
                        {({ elapsedTime }) =>
                            renderTime("hours", getTimeHours(daySeconds - elapsedTime))
                        }
                    </CountdownCircleTimer>
                </Grid>
                <Grid item xs={12} sm={2}>
                    <CountdownCircleTimer
                        {...timerProps}
                        colors={[["#EF798A"]]}
                        duration={hourSeconds}
                        initialRemainingTime={remainingTime % hourSeconds}
                        onComplete={(totalElapsedTime) => [
                            remainingTime - totalElapsedTime > minuteSeconds
                        ]}
                    >
                        {({ elapsedTime }) =>
                            renderTime("minutes", getTimeMinutes(hourSeconds - elapsedTime))
                        }
                    </CountdownCircleTimer>
                </Grid>
                <Grid item xs={12} sm={2}>
                    <CountdownCircleTimer
                        {...timerProps}
                        colors={[["#218380"]]}
                        duration={minuteSeconds}
                        initialRemainingTime={remainingTime % minuteSeconds}
                        onComplete={(totalElapsedTime) => [
                            remainingTime - totalElapsedTime > 0
                        ]}
                    >
                        {({ elapsedTime }) =>
                            renderTime("seconds", getTimeSeconds(elapsedTime))
                        }
                    </CountdownCircleTimer>
                </Grid>
                <Grid item xs sm></Grid>
            </Grid>
        </div>
    );
}
