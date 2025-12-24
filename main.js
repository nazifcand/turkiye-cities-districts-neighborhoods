const fs = require('fs');

fs.readFile('./export.json', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  try {
    const jsonData = JSON.parse(data);

    const cities = jsonData.map((item) => {
      const { districts, ...args } = item;
      return args;
    });

    const districts = jsonData.reduce((acc, item) => {
      item.districts.forEach((district) => {
        const { neighborhoods, ...args } = district;

        acc.push({ ...args, cityId: item.id });
      });
      return acc;
    }, []);

    const neighborhoods = jsonData.reduce((acc, item) => {
      item.districts.forEach((district) => {
        district.neighborhoods.forEach((neighborhood) => {
          acc.push({ ...neighborhood, districtId: district.id });
        });
      });
      return acc;
    }, []);

    fs.writeFile(
      './cities.json',
      JSON.stringify(cities, null, 2),
      'utf8',
      (writeErr) => {
        if (writeErr) {
          console.error('Error writing file:', writeErr);
        } else {
          console.log('cities.json has been saved.');
        }
      }
    );

    fs.writeFile(
      './districts.json',
      JSON.stringify(districts, null, 2),
      'utf8',
      (writeErr) => {
        if (writeErr) {
          console.error('Error writing file:', writeErr);
        } else {
          console.log('districts.json has been saved.');
        }
      }
    );

    fs.writeFile(
      './neighborhoods.json',
      JSON.stringify(neighborhoods, null, 2),
      'utf8',
      (writeErr) => {
        if (writeErr) {
          console.error('Error writing file:', writeErr);
        } else {
          console.log('neighborhoods.json has been saved.');
        }
      }
    );
  } catch (parseErr) {
    console.error('Error parsing JSON:', parseErr);
  }
});
