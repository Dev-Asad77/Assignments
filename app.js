// StopWatch Assignment

function StopWatch(){
    let startTime, endTime, running, duration = 0;
    this.start = function(){
        if(running)
            throw new Error('Stopwatch has already started!')

        running = true;
        startTime = new Date()
    }

    this.stop = function(){
        if(!running)
            throw new Error('Stopwatch as already stopped!')
        running = false;
        endTime = new Date();

        const seconds = (endTime.getTime() - startTime.getTime()) / 1000
        duration = duration + seconds
    }

    const reset = function(){
        endTime = null;
        startTime = null;
        running= false;
        duration = 0;
    }

    this.duration = function(){
        return duration
    }
}
